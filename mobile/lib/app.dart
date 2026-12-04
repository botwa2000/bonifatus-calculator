import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:bonifatus_mobile/l10n/app_localizations.dart';
import 'core/router/app_router.dart';
import 'core/theme/app_theme.dart';
import 'core/providers/theme_mode_provider.dart';
import 'core/providers/locale_provider.dart';
import 'core/trial/trial_mode.dart';
import 'features/auth/providers/auth_provider.dart';
import 'features/student/providers/quick_grades_provider.dart';
import 'features/student/providers/term_results_provider.dart';

final _messengerKey = GlobalKey<ScaffoldMessengerState>();

/// Trial mode (B12): once a child account is signed in, the grades kept on this device
/// move into it (also on a later start if an earlier upload was cut short).
Future<void> _moveTrialData(WidgetRef ref) async {
  final moved = await ref.read(trialMigrationProvider).run();
  if (moved == 0) return;
  ref.invalidate(quickGradesProvider);
  ref.invalidate(termResultsProvider);
  final ctx = _messengerKey.currentContext;
  if (ctx == null || !ctx.mounted) return;
  _messengerKey.currentState?.showSnackBar(
    SnackBar(content: Text(AppLocalizations.of(ctx)!.trialMovedToAccount(moved))),
  );
}

class BonifatusApp extends ConsumerWidget {
  const BonifatusApp({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final router = ref.watch(appRouterProvider);
    ref.listen(authStateNotifierProvider, (_, next) {
      final session = next.value;
      if (!next.isLoading &&
          session != null &&
          session.isAuthenticated &&
          session.role != 'parent') {
        _moveTrialData(ref);
      }
    });
    final themeMode = ref.watch(themeModeProvider).value ?? ThemeMode.system;
    final locale = ref.watch(localeProvider).value;

    return MaterialApp.router(
      title: 'Bonifatus',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light,
      darkTheme: AppTheme.dark,
      themeMode: themeMode,
      locale: locale,
      supportedLocales: const [
        Locale('en'),
        Locale('de'),
        Locale('fr'),
        Locale('it'),
        Locale('es'),
        Locale('ru'),
      ],
      localizationsDelegates: const [
        AppLocalizations.delegate,
        GlobalMaterialLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
      ],
      routerConfig: router,
      scaffoldMessengerKey: _messengerKey,
    );
  }
}
