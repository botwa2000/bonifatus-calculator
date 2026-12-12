import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import '../../l10n/app_localizations.dart';
import '../theme/app_colors.dart';
import '../theme/brand_colors.dart';

/// Trial mode (B12): the account is offered where it adds something — keeping the
/// grades beyond this phone and linking the family — never as a wall in front of the app.
///
/// The auth screens are opened with go(), not push(): the router redirects away from
/// /auth/* once signed in, which it can only see when the auth screen is the location.
/// Their "Continue without an account" link leads back.

/// After something was saved on the device: says where it is and offers the account.
void showTrialSavedSnackBar(BuildContext context) {
  final l10n = AppLocalizations.of(context)!;
  final messenger = ScaffoldMessenger.of(context);
  // Taken now: the snackbar outlives the screen that showed it.
  final router = GoRouter.of(context);
  messenger.showSnackBar(
    SnackBar(
      key: const Key('trial-saved-snackbar'),
      content: Text(l10n.trialSavedOnDevice),
      backgroundColor: AppColors.tierBest,
      duration: const Duration(seconds: 6),
      // A snackbar with an action stays until dismissed by default; this one must go,
      // or it still offers an account after sign-in. The trial card on home and in
      // settings keeps the same offer, so nobody loses the way to it.
      persist: false,
      action: SnackBarAction(
        label: l10n.trialCreateAccount,
        textColor: AppColors.white,
        onPressed: () => router.go('/auth/register'),
      ),
    ),
  );
}

/// The card at the top of the trial home and settings: what trial mode is, and the
/// two ways to an account (create one, or sign in to an existing one).
class TrialAccountCard extends StatelessWidget {
  const TrialAccountCard({super.key});

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final theme = Theme.of(context);
    final cs = theme.colorScheme;
    return Container(
      key: const Key('trial-account-card'),
      padding: const EdgeInsets.all(18),
      decoration: BoxDecoration(
        color: AppColors.primary.withValues(alpha: 0.08),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: AppColors.primary.withValues(alpha: 0.25)),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Row(
            children: [
              Icon(Icons.phone_android_rounded, color: context.brand.accent),
              const SizedBox(width: 10),
              Expanded(
                child: Text(
                  l10n.trialCardTitle,
                  style: theme.textTheme.titleMedium?.copyWith(
                    color: cs.onSurface,
                    fontWeight: FontWeight.w700,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 8),
          Text(
            l10n.trialCardBody,
            style: theme.textTheme.bodyMedium?.copyWith(color: cs.onSurfaceVariant),
          ),
          const SizedBox(height: 14),
          FilledButton.icon(
            key: const Key('trial-create-account'),
            onPressed: () => context.go('/auth/register'),
            icon: const Icon(Icons.cloud_done_outlined),
            label: Text(l10n.trialCreateAccount),
          ),
          const SizedBox(height: 4),
          TextButton(
            key: const Key('trial-sign-in'),
            onPressed: () => context.go('/auth/login'),
            child: Text(l10n.trialSignIn),
          ),
        ],
      ),
    );
  }
}
