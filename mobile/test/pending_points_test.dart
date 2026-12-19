import 'package:bonifatus_mobile/features/auth/providers/auth_provider.dart';
import 'package:bonifatus_mobile/features/parent/children/screens/children_screen.dart';
import 'package:bonifatus_mobile/features/parent/dashboard/parent_dashboard_screen.dart';
import 'package:bonifatus_mobile/features/parent/insights/parent_insights_screen.dart';
import 'package:bonifatus_mobile/features/parent/providers/children_provider.dart';
import 'package:bonifatus_mobile/l10n/app_localizations.dart';
import 'package:bonifatus_mobile/models/child_data.dart';
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:flutter_test/flutter_test.dart';

ChildQuickGrade _grade(String id, double pts, String status, {String source = 'notes'}) =>
    ChildQuickGrade(
      id: id,
      subjectId: 's',
      subjectNameMap: const {'en': 'Mathematics'},
      gradeValue: source == 'notes' ? '2' : '',
      gradeQualityTier: 'best',
      bonusPoints: pts,
      settlementStatus: status,
      gradedAt: DateTime(2026, 12, 1),
      gradeSource: source,
      termSchoolYear: source == 'notes' ? null : '2025-2026',
      rawTermType: source == 'notes' ? null : 'final',
    );

/// One open report card (40) and open notes (12 + 4), next to a report card (90) and a note (7)
/// that are already settled: 56 pending out of 153.
class _OneChild extends ChildrenQuickGradesNotifier {
  @override
  Future<List<ChildWithGrades>> build() async => [
        ChildWithGrades(childId: 'c', childName: 'Lena', grades: [
          _grade('open-report', 40, 'unsettled', source: 'calculator'),
          _grade('open-note', 12, 'unsettled'),
          _grade('open-note-2', 4, 'unsettled'),
          _grade('settled-report', 90, 'settled', source: 'calculator'),
          _grade('settled-note', 7, 'settled'),
        ]),
      ];
}

class _SignedOut extends AuthStateNotifier {
  @override
  Future<AuthState> build() async => AuthState.unauthenticated();
}

void main() {
  Future<void> show(WidgetTester tester, Widget screen) async {
    tester.view.physicalSize = const Size(1080, 2400);
    tester.view.devicePixelRatio = 2.75;
    addTearDown(tester.view.reset);
    await tester.pumpWidget(ProviderScope(
      key: UniqueKey(),
      overrides: [
        childrenQuickGradesProvider.overrideWith(_OneChild.new),
        authStateNotifierProvider.overrideWith(_SignedOut.new),
      ],
      child: MaterialApp(
        locale: const Locale('en'),
        localizationsDelegates: AppLocalizations.localizationsDelegates,
        supportedLocales: AppLocalizations.supportedLocales,
        home: screen,
      ),
    ));
    await tester.pumpAndSettle();
    expect(tester.takeException(), isNull);
  }

  /// The number in the one text on screen that matches [pattern].
  int shown(WidgetTester tester, RegExp pattern) {
    final texts = tester
        .widgetList<Text>(find.byType(Text))
        .map((t) => pattern.firstMatch(t.data ?? ''))
        .nonNulls
        .toList();
    expect(texts, hasLength(1), reason: '$pattern');
    return int.parse(texts.single.group(1)!);
  }

  testWidgets('home, Children and Insights show the same pending points', (tester) async {
    await show(tester, const ParentDashboardScreen());
    final home = shown(tester, RegExp(r'^(\d+) pts ready to settle$'));

    await show(tester, const ChildrenScreen());
    final children = shown(tester, RegExp(r'^(\d+) pts pending$'));

    await show(tester, const ParentInsightsScreen());
    final insights = shown(tester, RegExp(r'^\+(\d+) pts pending$'));

    expect({'home': home, 'children': children, 'insights': insights},
        {'home': 56, 'children': 56, 'insights': 56});
  });

  testWidgets('Children: the settled filter shows paid points without calling them pending',
      (tester) async {
    await show(tester, const ChildrenScreen());
    await tester.tap(find.text('Settled'));
    await tester.pumpAndSettle();
    expect(find.text('97 pts'), findsOneWidget);
    expect(find.textContaining('pts pending'), findsNothing);
  });
}
