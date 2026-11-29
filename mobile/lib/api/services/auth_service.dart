import 'package:dio/dio.dart';
import 'package:flutter/services.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_secure_storage/flutter_secure_storage.dart';
import '../../core/constants/app_constants.dart';
import '../client.dart';

/// Why an email + password sign-in failed. The server answers the same way for an
/// unknown email, an account without a password and a wrong password, so the app
/// can't (and must not) tell those apart.
enum PasswordLoginFailure { invalidCredentials, tooManyAttempts, emailNotVerified, network, server }

class PasswordLoginException implements Exception {
  final PasswordLoginFailure reason;
  /// Set with [PasswordLoginFailure.emailNotVerified]: the account to confirm.
  final String? userId;
  const PasswordLoginException(this.reason, {this.userId});
  @override
  String toString() => 'PasswordLoginException(${reason.name})';
}

PasswordLoginFailure _loginFailure(DioException e) {
  final status = e.response?.statusCode;
  final data = e.response?.data;
  final code = data is Map ? data['code'] : null;
  if (status == null) return PasswordLoginFailure.network;
  if (status == 401 || status == 400) return PasswordLoginFailure.invalidCredentials;
  if (status == 429) return PasswordLoginFailure.tooManyAttempts;
  if (status == 403 && code == 'EMAIL_NOT_VERIFIED') return PasswordLoginFailure.emailNotVerified;
  return PasswordLoginFailure.server;
}

sealed class GoogleSignInResult {}

class GoogleSignInAuthenticated extends GoogleSignInResult {
  final AuthSessionState session;
  GoogleSignInAuthenticated(this.session);
}

class GoogleSignInNeedsProfile extends GoogleSignInResult {
  final String name;
  final String email;
  final String idToken;
  GoogleSignInNeedsProfile({required this.name, required this.email, required this.idToken});
}

sealed class AppleSignInResult {}

class AppleSignInAuthenticated extends AppleSignInResult {
  final AuthSessionState session;
  AppleSignInAuthenticated(this.session);
}

class AppleSignInNeedsProfile extends AppleSignInResult {
  final String name;
  final String email;
  final String identityToken;
  AppleSignInNeedsProfile({required this.name, required this.email, required this.identityToken});
}

class DeleteAccountRefused implements Exception {
  final String code;
  DeleteAccountRefused(this.code);
}

String _serverError(DioException e, String fallback) {
  final data = e.response?.data;
  if (data is Map) return (data['error'] ?? data['message'] ?? fallback).toString();
  return fallback;
}

final authServiceProvider = Provider<AuthService>((ref) {
  return AuthService(ref.read(apiClientProvider), const FlutterSecureStorage());
});

class AuthSessionState {
  final bool isAuthenticated;
  final String? userId;
  final String? role;
  final String? name;
  final String? email;

  const AuthSessionState({
    required this.isAuthenticated,
    this.userId,
    this.role,
    this.name,
    this.email,
  });

  factory AuthSessionState.unauthenticated() =>
      const AuthSessionState(isAuthenticated: false);
}

class AuthService {
  final ApiClient _client;
  final FlutterSecureStorage _storage;

  AuthService(this._client, this._storage);

  static const int _sessionInactivityMinutes = 15;

  Future<AuthSessionState> restoreSession() async {
    try {
      final token = await _storage.read(key: AppConstants.keyAccessToken);
      if (token == null) return AuthSessionState.unauthenticated();

      // Force logout if app hasn't been used for _sessionInactivityMinutes minutes.
      // Biometric JWT is intentionally preserved so user can re-auth with biometric.
      final lastActiveStr = await _storage.read(key: AppConstants.keyLastActiveAt);
      if (lastActiveStr != null) {
        final lastActive = DateTime.tryParse(lastActiveStr);
        if (lastActive != null &&
            DateTime.now().difference(lastActive).inMinutes >= _sessionInactivityMinutes) {
          await _clearForInactivity();
          return AuthSessionState.unauthenticated();
        }
      }

      try {
        final resp = await _client.get('/api/mobile/auth/me');
        await _storage.write(
          key: AppConstants.keyLastActiveAt,
          value: DateTime.now().toIso8601String(),
        );
        return AuthSessionState(
          isAuthenticated: true,
          userId: resp.data['id'] as String?,
          role: resp.data['role'] as String?,
          name: resp.data['name'] as String?,
          email: resp.data['email'] as String?,
        );
      } on DioException catch (e) {
        if (e.response?.statusCode == 401) {
          // Token is genuinely invalid — clear everything including biometric JWT.
          await _clearExpiredToken();
        } else {
          // Network error / 5xx — token may still be valid; preserve biometric JWT
          // so the button stays visible and the user can re-auth when connectivity returns.
          await _clearForInactivity();
        }
        return AuthSessionState.unauthenticated();
      } catch (_) {
        await _clearForInactivity();
        return AuthSessionState.unauthenticated();
      }
    } on PlatformException catch (_) {
      // Android Keystore key invalidated — wipe all corrupted entries.
      try { await _storage.deleteAll(); } catch (_) {}
      return AuthSessionState.unauthenticated();
    }
  }

  Future<AuthSessionState> login({
    required String email,
    required String password,
  }) async {
    try {
      final resp = await _client.post('/api/mobile/auth/signin', data: {
        'email': email,
        'password': password,
      });

      final token = resp.data['accessToken'] as String?;
      if (token == null) throw Exception('No access token in response');

      await _storage.write(key: AppConstants.keyAccessToken, value: token);
      await _storage.write(
        key: AppConstants.keyLastActiveAt,
        value: DateTime.now().toIso8601String(),
      );

      return AuthSessionState(
        isAuthenticated: true,
        userId: resp.data['user']?['id'] as String?,
        role: resp.data['user']?['role'] as String?,
        name: resp.data['user']?['name'] as String?,
        email: resp.data['user']?['email'] as String?,
      );
    } on DioException catch (e) {
      final data = e.response?.data;
      throw PasswordLoginException(
        _loginFailure(e),
        userId: data is Map ? data['userId'] as String? : null,
      );
    }
  }

  Future<({String userId, String email})> register({
    required String email,
    required String password,
    required String fullName,
    required String dateOfBirth,
    required String role,
    String? turnstileToken,
  }) async {
    final body = <String, dynamic>{
      'email': email,
      'password': password,
      'fullName': fullName,
      'dateOfBirth': dateOfBirth,
      'role': role,
    };
    if (turnstileToken != null) body['turnstileToken'] = turnstileToken;

    final resp = await _client.post('/api/auth/register', data: body);
    return (
      userId: resp.data['userId'] as String,
      email: resp.data['email'] as String,
    );
  }

  Future<void> verifyEmail({
    required String userId,
    required String code,
    String purpose = 'email_verification',
  }) async {
    await _client.post('/api/auth/verify-email', data: {
      'userId': userId,
      'code': code,
      'purpose': purpose,
    });
  }

  Future<void> forgotPassword({required String email}) async {
    await _client.post('/api/auth/forgot-password', data: {'email': email});
  }

  /// Authenticate using the stored biometric JWT (survives explicit logout).
  /// Writes the token back as keyAccessToken so subsequent API calls work.
  /// Clears keyBiometricJwt if the token is expired or invalid.
  Future<AuthSessionState> restoreFromBiometricToken() async {
    final String? token;
    try {
      token = await _storage.read(key: AppConstants.keyBiometricJwt);
    } on PlatformException catch (_) {
      try { await _storage.deleteAll(); } catch (_) {}
      return AuthSessionState.unauthenticated();
    }
    if (token == null || token.isEmpty) return AuthSessionState.unauthenticated();

    await _storage.write(key: AppConstants.keyAccessToken, value: token);
    try {
      final resp = await _client.get('/api/mobile/auth/me');
      return AuthSessionState(
        isAuthenticated: true,
        userId: resp.data['id'] as String?,
        role: resp.data['role'] as String?,
        name: resp.data['name'] as String?,
        email: resp.data['email'] as String?,
      );
    } catch (_) {
      await _clearExpiredToken();
      await _storage.delete(key: AppConstants.keyBiometricJwt);
      return AuthSessionState.unauthenticated();
    }
  }

  Future<void> logout() async {
    // Clear only the access token — biometric JWT survives so the user can re-authenticate
    // with biometric after logging back in manually.
    await _storage.delete(key: AppConstants.keyAccessToken);
    // ignore: unawaited_futures
    _signOutServerAsync();
  }

  Future<void> _signOutServerAsync() async {
    try {
      await _client.post('/api/auth/signout', data: {});
    } catch (_) {}
  }

  Future<GoogleSignInResult> loginWithGoogle({
    required String idToken,
    String? role,
    String? fullName,
    String? dateOfBirth,
  }) async {
    try {
      final data = <String, dynamic>{'idToken': idToken};
      if (role != null) data['role'] = role;
      if (fullName != null) data['fullName'] = fullName;
      if (dateOfBirth != null) data['dateOfBirth'] = dateOfBirth;

      final resp = await _client.post('/api/mobile/auth/google', data: data);

      if (resp.data['status'] == 'needs_profile') {
        return GoogleSignInNeedsProfile(
          name: (resp.data['name'] as String?) ?? '',
          email: (resp.data['email'] as String?) ?? '',
          idToken: idToken,
        );
      }

      final token = resp.data['accessToken'] as String?;
      if (token == null) throw Exception('No access token in response');

      await _storage.write(key: AppConstants.keyAccessToken, value: token);
      await _storage.write(key: AppConstants.keyLastActiveAt, value: DateTime.now().toIso8601String());

      return GoogleSignInAuthenticated(AuthSessionState(
        isAuthenticated: true,
        userId: resp.data['user']?['id'] as String?,
        role: resp.data['user']?['role'] as String?,
        name: resp.data['user']?['name'] as String?,
        email: resp.data['user']?['email'] as String?,
      ));
    } on DioException catch (e) {
      throw Exception(_serverError(e, 'Google sign-in failed'));
    }
  }

  Future<AppleSignInResult> loginWithApple({
    required String identityToken,
    String? role,
    String? fullName,
    String? dateOfBirth,
  }) async {
    try {
      final data = <String, dynamic>{'identityToken': identityToken};
      if (role != null) data['role'] = role;
      if (fullName != null) data['fullName'] = fullName;
      if (dateOfBirth != null) data['dateOfBirth'] = dateOfBirth;

      final resp = await _client.post('/api/mobile/auth/apple', data: data);

      if (resp.data['status'] == 'needs_profile') {
        return AppleSignInNeedsProfile(
          name: (resp.data['name'] as String?) ?? '',
          email: (resp.data['email'] as String?) ?? '',
          identityToken: identityToken,
        );
      }

      final token = resp.data['accessToken'] as String?;
      if (token == null) throw Exception('No access token in response');

      await _storage.write(key: AppConstants.keyAccessToken, value: token);
      await _storage.write(key: AppConstants.keyLastActiveAt, value: DateTime.now().toIso8601String());

      return AppleSignInAuthenticated(AuthSessionState(
        isAuthenticated: true,
        userId: resp.data['user']?['id'] as String?,
        role: resp.data['user']?['role'] as String?,
        name: resp.data['user']?['name'] as String?,
        email: resp.data['user']?['email'] as String?,
      ));
    } on DioException catch (e) {
      throw Exception(_serverError(e, 'Apple sign-in failed'));
    }
  }

  /// False for accounts created with Google or Apple (no password): they confirm
  /// deletion by typing their e-mail address.
  Future<bool> accountHasPassword() async {
    final resp = await _client.get('/api/mobile/auth/me');
    final data = resp.data;
    return !(data is Map && data['hasPassword'] == false);
  }

  /// Deletes the signed-in account. Pass [password], or [confirmEmail] for an
  /// account without a password. Throws [DeleteAccountRefused] with the server's
  /// `errorCode` (wrong_password, email_mismatch, …) when the confirmation is refused.
  Future<void> deleteAccount({String? password, String? confirmEmail}) async {
    try {
      await _client.post('/api/profile/delete', data: {
        if (password != null) 'password': password,
        if (confirmEmail != null) 'confirmEmail': confirmEmail,
      });
    } on DioException catch (e) {
      final data = e.response?.data;
      if (e.response?.statusCode == 400 && data is Map && data['errorCode'] is String) {
        throw DeleteAccountRefused(data['errorCode'] as String);
      }
      rethrow;
    }
    await _storage.deleteAll();
  }

  // Called on inactivity timeout — clears access token and timestamp but keeps
  // biometric JWT so user can re-authenticate with fingerprint from the login screen.
  Future<void> _clearForInactivity() async {
    await Future.wait([
      _storage.delete(key: AppConstants.keyAccessToken),
      _storage.delete(key: AppConstants.keyLastActiveAt),
    ]);
  }

  // Called when a token is confirmed invalid (401 on /me, or session restore fails).
  // Clears the access token AND the biometric JWT snapshot (which was tied to that token).
  // Preserves biometric_enabled flag and device ID.
  Future<void> _clearExpiredToken() async {
    await Future.wait([
      _storage.delete(key: AppConstants.keyAccessToken),
      _storage.delete(key: AppConstants.keyBiometricJwt),
      _storage.delete(key: AppConstants.keyLastActiveAt),
    ]);
  }
}
