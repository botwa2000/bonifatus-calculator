import 'package:bonifatus_mobile/api/services/grade_service.dart';
import 'package:bonifatus_mobile/core/router/app_router.dart';
import 'package:bonifatus_mobile/core/trial/trial_mode.dart';
import 'package:bonifatus_mobile/core/trial/trial_store.dart';
import 'package:bonifatus_mobile/models/calculator_config.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

// Trial mode (growth plan B12): grades without an account stay on the device, the bonus
// is calculated with the server's formula, and after sign-up they move into the account.

const _system = GradingSystem(
  id: 'gs-de',
  name: 'DE',
  minGrade: 1,
  maxGrade: 6,
  isLowerBetter: true,
);

const _config = CalculatorConfig(
  gradingSystems: [_system],
  subjects: [
    SubjectItem(id: 'math', name: 'Mathe', isCoreSubject: true),
    SubjectItem(id: 'art', name: 'Kunst', isCoreSubject: false),
  ],
  categories: [],
  bonusFactors: [
    BonusFactor(factorType: 'grade_tier', factorKey: 'best', factorValue: 2),
    BonusFactor(factorType: 'grade_tier', factorKey: 'second', factorValue: 1),
    BonusFactor(factorType: 'grade_tier', factorKey: 'third', factorValue: 0),
    BonusFactor(factorType: 'grade_tier', factorKey: 'below', factorValue: -1),
    BonusFactor(factorType: 'term_type', factorKey: 'semester_1', factorValue: 0.5),
    BonusFactor(factorType: 'term_type', factorKey: 'semester_2', factorValue: 1),
  ],
  termTypes: [],
);

/// Records uploads; fails the subjects named in [failFor].
class _FakeGrades implements GradeService {
  final terms = <Map<String, dynamic>>[];
  final quick = <String>[];
  Set<String> failFor = {};

  @override
  Future<String> saveTerm({
    required String gradingSystemId,
    required int classLevel,
    required String termType,
    required String schoolYear,
    String? termName,
    required List<Map<String, dynamic>> subjects,
  }) async {
    terms.add({'termType': termType, 'subjects': subjects});
    return 'server-term';
  }

  @override
  Future<({String id, double bonusPoints})> saveQuickGrade({
    required String subjectId,
    required String gradingSystemId,
    required int classLevel,
    required String gradeValue,
    String? note,
  }) async {
    if (failFor.contains(subjectId)) throw Exception('offline');
    quick.add(subjectId);
    return (id: 'server-grade', bonusPoints: 0.0);
  }

  @override
  dynamic noSuchMethod(Invocation i) => super.noSuchMethod(i);
}

Future<TrialStore> _store() async {
  SharedPreferences.setMockInitialValues({});
  return TrialStore(await SharedPreferences.getInstance());
}

void main() {
  test(
    'a quick grade is kept on the device with the server formula (class × term × tier)',
    () async {
      final store = await _store();
      await store.addQuickGrade(
        subjectId: 'math',
        gradingSystemId: 'gs-de',
        classLevel: 5,
        gradeValue: '1',
      );
      await store.addQuickGrade(
        subjectId: 'art',
        gradingSystemId: 'gs-de',
        classLevel: 5,
        gradeValue: '5',
      );

      final grades = store.quickGrades(_config);
      final math = grades.firstWhere((g) => g.subjectId == 'math');
      expect(math.gradeQualityTier, 'best');
      // Class 5 × semester_2 (the server's default for quick grades) 1.0 × best 2 = 10.
      expect(math.bonusPoints, 10);
      expect(math.localizedName('de'), 'Mathe');
      expect(grades.firstWhere((g) => g.subjectId == 'art').bonusPoints, -5);
      expect(grades.first.id, startsWith('local-'));
    },
  );

  test('a report card sums its subjects and never goes below zero', () async {
    final store = await _store();
    final id = await store.saveTerm(
      gradingSystemId: 'gs-de',
      classLevel: 6,
      termType: 'semester_1',
      schoolYear: '2026/27',
      subjects: [
        {'subjectId': 'math', 'grade': '2', 'weight': 1.0},
        {'subjectId': 'art', 'grade': '1', 'weight': 2.0},
      ],
    );
    var term = store.terms(_config).single;
    expect(term.id, id);
    // 6 × 0.5 × (second 1 × 1 + best 2 × 2) = 15.
    expect(term.totalBonusPoints, 15);
    expect(term.subjects.first.gradeNormalized100, 80);

    // Editing keeps the id and the date; a weak card is floored at 0.
    await store.saveTerm(
      id: id,
      gradingSystemId: 'gs-de',
      classLevel: 6,
      termType: 'semester_1',
      schoolYear: '2026/27',
      subjects: [
        {'subjectId': 'math', 'grade': '6', 'weight': 1.0},
      ],
    );
    term = store.terms(_config).single;
    expect(term.id, id);
    expect(term.totalBonusPoints, 0);
  });

  test(
    'after sign-up everything moves into the account; a failed upload stays on the device',
    () async {
      final store = await _store();
      await store.saveTerm(
        gradingSystemId: 'gs-de',
        classLevel: 6,
        termType: 'semester_1',
        schoolYear: '2026/27',
        subjects: [
          {'subjectId': 'math', 'grade': '2', 'weight': 1.0},
        ],
      );
      await store.addQuickGrade(
        subjectId: 'math',
        gradingSystemId: 'gs-de',
        classLevel: 6,
        gradeValue: '1',
      );
      await store.addQuickGrade(
        subjectId: 'art',
        gradingSystemId: 'gs-de',
        classLevel: 6,
        gradeValue: '2',
      );

      final api = _FakeGrades()..failFor = {'art'};
      final moved = await TrialMigration(store, api).run();
      expect(moved, 2);
      expect(api.terms.single['termType'], 'semester_1');
      expect(api.quick, ['math']);
      // Only the refused grade is left, and the next run uploads it.
      expect(store.termRecords, isEmpty);
      expect(store.quickRecords.single['subjectId'], 'art');

      api.failFor = {};
      expect(await TrialMigration(store, api).run(), 1);
      expect(store.isEmpty, isTrue);
    },
  );

  test('app links lead to the report-card screen; parents land on their home', () {
    expect(appLinkTarget('zeugnis-eintragen', parent: false), '/student/calculator');
    expect(appLinkTarget('zeugnis-eintragen', parent: true), '/parent/home');
    expect(appLinkTarget('unknown', parent: false), '/student/home');
  });
}
