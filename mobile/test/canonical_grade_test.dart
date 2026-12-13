import 'package:bonifatus_mobile/models/calculator_config.dart';
import 'package:flutter_test/flutter_test.dart';

// Mirrors lib/calculator/grade-validation.test.ts: the app and the server must agree.
GradingSystem _system(List<String> grades,
        {String scaleType = 'numeric', double min = 1, double max = 6}) =>
    GradingSystem(
      id: 'x',
      name: 'x',
      minGrade: min,
      maxGrade: max,
      isLowerBetter: true,
      scaleType: scaleType,
      gradeDefinitions: [for (final g in grades) GradeDefinition(grade: g)],
    );

void main() {
  final de16 = _system(
      ['1', '1-', '2+', '2', '2-', '3+', '3', '3-', '4+', '4', '4-', '5+', '5', '5-', '6']);
  final ch = _system(['6', '5.5', '5', '4.5', '4', '1']);
  final usLetter = _system(['A+', 'A', 'A-', 'B', 'F'], scaleType: 'letter');
  final caPercent = _system(['A+', 'A', 'B', 'F'], scaleType: 'percentage');
  final gym = _system(['15', '10', '1', '0']);

  test('accepts the grades of the system', () {
    expect(de16.canonicalGrade('1'), '1');
    expect(de16.canonicalGrade('2+'), '2+');
    expect(de16.canonicalGrade('5-'), '5-');
    expect(gym.canonicalGrade('0'), '0');
    expect(gym.canonicalGrade('15'), '15');
  });

  test('returns the spelling of the system', () {
    expect(usLetter.canonicalGrade('a-'), 'A-');
    expect(de16.canonicalGrade(' 03 '), '3');
    expect(ch.canonicalGrade('5,5'), '5.5');
  });

  test('rejects values that are no grade of the system', () {
    for (final v in ['A', '7', '0', '2.5', '', '   ']) {
      expect(de16.canonicalGrade(v), isNull, reason: v);
    }
    expect(usLetter.canonicalGrade('1'), isNull);
    expect(usLetter.canonicalGrade('E'), isNull);
    expect(ch.canonicalGrade('5.25'), isNull);
    expect(gym.canonicalGrade('16'), isNull);
    expect(gym.canonicalGrade('00'), isNull);
  });

  test('takes percentages from 0 to 100 on a percentage scale', () {
    expect(caPercent.canonicalGrade('A'), 'A');
    expect(caPercent.canonicalGrade('87'), '87');
    expect(caPercent.canonicalGrade('87,5'), '87.5');
    expect(caPercent.canonicalGrade('87 %'), '87');
    expect(caPercent.canonicalGrade('0'), '0');
    expect(caPercent.canonicalGrade('100'), '100');
    expect(caPercent.canonicalGrade('101'), isNull);
    expect(caPercent.canonicalGrade('-5'), isNull);
    expect(caPercent.canonicalGrade('Z'), isNull);
    expect(usLetter.canonicalGrade('87'), isNull);
  });

  test('takes a number in range for a system without a grade list', () {
    final plain = _system([]);
    expect(plain.canonicalGrade('3'), '3');
    expect(plain.canonicalGrade('2,5'), '2.5');
    expect(plain.canonicalGrade('7'), isNull);
    expect(plain.canonicalGrade('A'), isNull);
  });
}
