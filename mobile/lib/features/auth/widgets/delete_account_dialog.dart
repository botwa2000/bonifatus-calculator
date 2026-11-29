import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';

import '../../../api/services/auth_service.dart';
import '../../../core/theme/app_colors.dart';
import '../../../l10n/app_localizations.dart';
import '../providers/auth_provider.dart';

/// Settings → Delete account, for parents and children.
///
/// Accounts with a password confirm with it; accounts created with Google or Apple
/// have none and confirm by typing their e-mail address. A refused confirmation keeps
/// the dialog open with a translated message.
Future<void> showDeleteAccountDialog(
  BuildContext context,
  WidgetRef ref,
) async {
  final l10n = AppLocalizations.of(context)!;
  final messenger = ScaffoldMessenger.of(context);
  bool hasPassword;
  try {
    hasPassword = await ref.read(authServiceProvider).accountHasPassword();
  } catch (_) {
    messenger.showSnackBar(
      SnackBar(
        content: Text(l10n.settingsDeleteAccountError),
        backgroundColor: AppColors.error,
      ),
    );
    return;
  }
  if (!context.mounted) return;

  final ctrl = TextEditingController();
  String? error;
  bool busy = false;
  final deleted = await showDialog<bool>(
    context: context,
    builder: (ctx) => StatefulBuilder(
      builder: (ctx, setDialogState) {
        Future<void> submit() async {
          final value = ctrl.text.trim();
          if (value.isEmpty || busy) return;
          setDialogState(() {
            busy = true;
            error = null;
          });
          try {
            await ref
                .read(authStateNotifierProvider.notifier)
                .deleteAccount(
                  password: hasPassword ? ctrl.text : null,
                  confirmEmail: hasPassword ? null : value,
                );
            if (ctx.mounted) Navigator.of(ctx).pop(true);
          } on DeleteAccountRefused catch (e) {
            setDialogState(() {
              busy = false;
              error = e.code == 'wrong_password'
                  ? l10n.settingsDeleteAccountWrongPassword
                  : e.code == 'email_mismatch'
                  ? l10n.settingsDeleteAccountEmailMismatch
                  : l10n.settingsDeleteAccountError;
            });
          } catch (_) {
            setDialogState(() {
              busy = false;
              error = l10n.settingsDeleteAccountError;
            });
          }
        }

        return AlertDialog(
          title: Text(l10n.settingsDeleteAccountDialogTitle),
          content: SingleChildScrollView(
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(l10n.settingsDeleteAccountDialogContent),
                if (!hasPassword) ...[
                  const SizedBox(height: 12),
                  Text(l10n.settingsDeleteAccountEmailHint),
                ],
                const SizedBox(height: 16),
                TextField(
                  controller: ctrl,
                  obscureText: hasPassword,
                  autocorrect: false,
                  enableSuggestions: !hasPassword,
                  keyboardType: hasPassword
                      ? TextInputType.visiblePassword
                      : TextInputType.emailAddress,
                  textInputAction: TextInputAction.done,
                  onSubmitted: (_) => submit(),
                  decoration: InputDecoration(
                    labelText: hasPassword
                        ? l10n.settingsCurrentPassword
                        : l10n.settingsDeleteAccountEmailLabel,
                    errorText: error,
                    errorMaxLines: 3,
                    border: const OutlineInputBorder(),
                  ),
                  onChanged: (_) => setDialogState(() => error = null),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: busy ? null : () => Navigator.of(ctx).pop(false),
              child: Text(l10n.settingsCancel),
            ),
            TextButton(
              onPressed: ctrl.text.trim().isEmpty || busy ? null : submit,
              style: TextButton.styleFrom(foregroundColor: AppColors.error),
              child: busy
                  ? const SizedBox(
                      width: 18,
                      height: 18,
                      child: CircularProgressIndicator(strokeWidth: 2),
                    )
                  : Text(l10n.settingsDeleteAccountConfirm),
            ),
          ],
        );
      },
    ),
  );
  // The field is still on screen while the dialog animates out.
  Future.delayed(const Duration(milliseconds: 500), ctrl.dispose);
  if (deleted == true && context.mounted) context.go('/onboarding');
}
