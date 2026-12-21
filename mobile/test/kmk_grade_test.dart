import 'package:flutter_test/flutter_test.dart';
import 'package:bonifatus_mobile/utils/kmk_grade.dart';

// KMK Oberstufenvereinbarung (i. d. F. vom 06.06.2024), Anlage 4: total points → note.
const anlage4 = <List<num>>[
  [900, 823, 1.0],
  [822, 805, 1.1],
  [804, 787, 1.2],
  [786, 769, 1.3],
  [768, 751, 1.4],
  [750, 733, 1.5],
  [732, 715, 1.6],
  [714, 697, 1.7],
  [696, 679, 1.8],
  [678, 661, 1.9],
  [660, 643, 2.0],
  [642, 625, 2.1],
  [624, 607, 2.2],
  [606, 589, 2.3],
  [588, 571, 2.4],
  [570, 553, 2.5],
  [552, 535, 2.6],
  [534, 517, 2.7],
  [516, 499, 2.8],
  [498, 481, 2.9],
  [480, 463, 3.0],
  [462, 445, 3.1],
  [444, 427, 3.2],
  [426, 409, 3.3],
  [408, 391, 3.4],
  [390, 373, 3.5],
  [372, 355, 3.6],
  [354, 337, 3.7],
  [336, 319, 3.8],
  [318, 301, 3.9],
  [300, 300, 4.0],
];

void main() {
  test('matches KMK Anlage 4 for every total (points average = E / 60)', () {
    for (final row in anlage4) {
      for (var e = row[1].toInt(); e <= row[0].toInt(); e++) {
        expect(kmkGradeFromPoints(e / 60), row[2], reason: 'E = $e');
      }
    }
  });

  test('cuts off instead of rounding', () {
    expect(kmkGradeFromPoints(11.4), 1.8);
    expect(kmkGradeFromPoints(10.5), 2.1);
    expect(kmkGradeFromPoints(11.6), 1.8);
  });

  test('keeps the ends of the scale', () {
    expect(kmkGradeFromPoints(15), 1.0);
    expect(kmkGradeFromPoints(0), 6.0);
    expect(kmkGradeFromPoints(1), 5.3);
    expect(kmkGradeLabel(11.4), '≈ 1.8');
  });

  test('survives the normalized → points round trip of the models', () {
    // models: points = 0 + (normalized / 100) * 15
    for (final p in [11.0, 11.4, 11.6, 8.0, 5.0]) {
      final normalized = p / 15 * 100;
      expect(kmkGradeFromPoints(normalized / 100 * 15), kmkGradeFromPoints(p));
    }
  });
}
