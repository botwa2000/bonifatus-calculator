// Store-release check on a real iOS simulator (Codemagic workflow ios-sim-check):
// a fresh install opens in trial mode (B12), a grade entered without an account is
// saved on the device, and the trial home offers an account. Screenshots of every
// step are written by test_driver/integration_test.dart.
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:integration_test/integration_test.dart';

import 'package:bonifatus_mobile/l10n/app_localizations.dart';
import 'package:bonifatus_mobile/main.dart' as app;

void main() {
  final binding = IntegrationTestWidgetsFlutterBinding.ensureInitialized();

  /// Pumps until [finder] matches (pumpAndSettle can hang on looping animations).
  Future<void> waitFor(WidgetTester tester, Finder finder,
      {Duration timeout = const Duration(seconds: 30)}) async {
    final end = DateTime.now().add(timeout);
    while (DateTime.now().isBefore(end)) {
      await tester.pump(const Duration(milliseconds: 250));
      if (finder.evaluate().isNotEmpty) return;
    }
    throw TestFailure('Timed out waiting for $finder');
  }

  Future<void> shot(WidgetTester tester, String name) async {
    await tester.pump(const Duration(milliseconds: 600));
    await binding.takeScreenshot(name);
  }

  AppLocalizations l10nOf(WidgetTester tester) =>
      AppLocalizations.of(tester.element(find.byType(Scaffold).first))!;

  testWidgets('fresh install: trial mode, grade saved on the device', (tester) async {
    app.main();

    // First launch: the short walkthrough, then the trial home.
    await waitFor(tester, find.byKey(const Key('onboarding-sign-in')), timeout: const Duration(seconds: 60));
    await shot(tester, '01_onboarding');
    await tester.tap(find.text(l10nOf(tester).onboardingSkip));

    await waitFor(tester, find.byKey(const Key('get-started-card')));
    await waitFor(tester, find.byKey(const Key('trial-account-card')));
    await shot(tester, '02_trial_home');

    // "Enter your first grade" → capture → manual entry.
    await tester.tap(find.byKey(const Key('get-started-add-grade')));
    await waitFor(tester, find.byKey(const Key('capture-enter-manually')));
    await shot(tester, '03_capture');
    await tester.tap(find.byKey(const Key('capture-enter-manually')));

    final l10n = l10nOf(tester);
    await waitFor(tester, find.text(l10n.captureSelectSubject));
    await tester.tap(find.text(l10n.captureSelectSubject).first);

    // Subject sheet: pick the first subject offered.
    final sheet = find.byWidgetPredicate((w) => w.runtimeType.toString() == '_SubjectPickerSheet');
    await waitFor(tester, sheet);
    final chips = find.descendant(of: sheet, matching: find.byType(GestureDetector));
    await waitFor(tester, chips);
    await shot(tester, '04_subject_sheet');
    await tester.tap(chips.first);
    await tester.pump(const Duration(seconds: 1));

    // Best grade of whichever grading system the trial uses.
    for (final g in ['1', 'A', '15', '6', '10']) {
      final f = find.text(g);
      if (f.evaluate().isNotEmpty) {
        await tester.tap(f.first);
        break;
      }
    }
    await tester.pump(const Duration(milliseconds: 500));
    await shot(tester, '05_grade_entered');

    await tester.tap(find.text(l10n.captureSaveAll(1)));
    await waitFor(tester, find.byKey(const Key('trial-saved-snackbar')));
    await shot(tester, '06_saved_on_device');

    // The trial home keeps offering an account.
    await waitFor(tester, find.byKey(const Key('trial-account-card')));
    await tester.pump(const Duration(seconds: 2));
    await shot(tester, '07_trial_home_with_grade');
  });
}
