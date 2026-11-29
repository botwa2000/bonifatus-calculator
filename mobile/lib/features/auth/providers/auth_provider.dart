import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../../api/services/auth_service.dart';

export '../../../api/services/auth_service.dart' show PasswordLoginException, PasswordLoginFailure, GoogleSignInResult, GoogleSignInAuthenticated, GoogleSignInNeedsProfile, AppleSignInResult, AppleSignInAuthenticated, AppleSignInNeedsProfile;

// Re-export AuthSessionState under the shorter name used throughout the app
typedef AuthState = AuthSessionState;

class AuthStateNotifier extends AsyncNotifier<AuthState> {
  @override
  Future<AuthState> build() async {
    if (kIsWeb && kDebugMode) {
      return const AuthState(
        isAuthenticated: true,
        userId: 'demo-parent-id',
        role: 'parent',
        name: 'Alexander Perel',
        email: 'alexander.perel@gmail.com',
      );
    }
    final service = ref.read(authServiceProvider);
    return service.restoreSession();
  }

  Future<void> login({required String email, required String password}) async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() async {
      final service = ref.read(authServiceProvider);
      return service.login(email: email, password: password);
    });
  }

  Future<void> logout() async {
    final service = ref.read(authServiceProvider);
    await service.logout();
    state = AsyncValue.data(AuthState.unauthenticated());
  }

  Future<void> loginWithBiometrics() async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(() async {
      final service = ref.read(authServiceProvider);
      final session = await service.restoreFromBiometricToken();
      if (!session.isAuthenticated) throw Exception('Session expired. Please sign in with your password.');
      return session;
    });
  }

  Future<GoogleSignInResult> loginWithGoogle({
    required String idToken,
    String? role,
    String? fullName,
    String? dateOfBirth,
  }) async {
    final service = ref.read(authServiceProvider);
    final result = await service.loginWithGoogle(
      idToken: idToken,
      role: role,
      fullName: fullName,
      dateOfBirth: dateOfBirth,
    );
    if (result is GoogleSignInAuthenticated) {
      state = AsyncValue.data(result.session);
    }
    return result;
  }

  Future<AppleSignInResult> loginWithApple({
    required String identityToken,
    String? role,
    String? fullName,
    String? dateOfBirth,
  }) async {
    final service = ref.read(authServiceProvider);
    final result = await service.loginWithApple(
      identityToken: identityToken,
      role: role,
      fullName: fullName,
      dateOfBirth: dateOfBirth,
    );
    if (result is AppleSignInAuthenticated) {
      state = AsyncValue.data(result.session);
    }
    return result;
  }

  /// Throws when the server refuses; the account and session then stay as they were.
  Future<void> deleteAccount({String? password, String? confirmEmail}) async {
    final service = ref.read(authServiceProvider);
    await service.deleteAccount(password: password, confirmEmail: confirmEmail);
    state = AsyncValue.data(AuthState.unauthenticated());
  }
}

final authStateNotifierProvider =
    AsyncNotifierProvider<AuthStateNotifier, AuthState>(AuthStateNotifier.new);

/// The signed-in account's id, or null when signed out. Every provider that holds one
/// account's data watches it, so it is rebuilt when the account changes: signing out and
/// in as someone else on the same device never shows the previous account's data.
final currentUserIdProvider = Provider<String?>(
  (ref) => ref.watch(authStateNotifierProvider.select((auth) => auth.value?.userId)),
);
