import 'dart:convert';
import 'dart:io';

import 'package:bonifatus_mobile/models/calculator_config.dart';
import 'package:flutter_test/flutter_test.dart';

// Mirrors lib/calculator/tier.test.ts: the app and the server must score alike. Both read
// the live grading systems (prod, Dec 2026, with migration 0031's min_percent bands).
List<GradingSystem> _loadSystems() {
  final raw = jsonDecode(
    File('../lib/calculator/__fixtures__/grading-systems.json').readAsStringSync(),
  ) as List;
  return [
    for (final s in raw.cast<Map<String, dynamic>>())
      GradingSystem.fromJson({...s, 'id': s['code'], 'name': s['code']}),
  ];
}

/// deriveTier as the app had it before percentage bands (commit 3a15536).
String _previousDeriveTier(GradingSystem s, String grade) {
  final cleaned = grade.trim();
  final def = s.gradeDefinitions
      .where((d) => d.grade.toLowerCase() == cleaned.toLowerCase())
      .firstOrNull;
  return def?.qualityTier ?? 'below';
}

void main() {
  final systems = _loadSystems();
  GradingSystem byCode(String code) => systems.firstWhere((s) => s.id == code);
  final ca = byCode('CA_PERCENT');
  final india = byCode('IN_PERCENT');
  final percent = systems.where((s) => s.scaleType == 'percentage').toList();

  test('fixture holds all live systems', () {
    expect(systems.length, 17);
    expect(percent.map((s) => s.id), containsAll(['CA_PERCENT', 'IN_PERCENT']));
  });

  test('Canada (Ontario bands): boundary values', () {
    expect(ca.deriveTier('0'), 'below');
    expect(ca.deriveTier('49'), 'below');
    expect(ca.deriveTier('50'), 'below');
    expect(ca.deriveTier('85'), 'best');
    expect(ca.deriveTier('100'), 'best');
  });

  test('Canada: the edges between tiers', () {
    expect(ca.deriveTier('59.9'), 'below');
    expect(ca.deriveTier('60'), 'third');
    expect(ca.deriveTier('69'), 'third');
    expect(ca.deriveTier('70'), 'second');
    expect(ca.deriveTier('79.5'), 'second');
    expect(ca.deriveTier('80'), 'best');
  });

  test('India (CBSE bands): boundary values', () {
    expect(india.deriveTier('0'), 'below');
    expect(india.deriveTier('49'), 'third');
    expect(india.deriveTier('50'), 'third');
    expect(india.deriveTier('85'), 'best');
    expect(india.deriveTier('100'), 'best');
  });

  test('India: the edges between tiers', () {
    expect(india.deriveTier('32'), 'below');
    expect(india.deriveTier('33'), 'third');
    expect(india.deriveTier('60'), 'third');
    expect(india.deriveTier('61'), 'second');
    expect(india.deriveTier('80'), 'second');
    expect(india.deriveTier('81'), 'best');
  });

  test('accepts the forms canonicalGrade accepts', () {
    expect(ca.deriveTier('85 %'), 'best');
    expect(ca.deriveTier('85%'), 'best');
    expect(ca.deriveTier('85,5'), 'best');
    expect(ca.deriveTier(' 085 '), 'best');
  });

  test('a number outside 0–100 or no number has no band', () {
    expect(ca.deriveTier('101'), 'below');
    expect(ca.deriveTier('-5'), 'below');
    expect(ca.deriveTier('abc'), 'below');
    expect(ca.deriveTier(''), 'below');
  });

  test('every band floor and every letter keeps its own tier', () {
    for (final s in percent) {
      for (final d in s.gradeDefinitions) {
        final floor = d.minPercent!;
        final asText = floor == floor.truncateToDouble() ? floor.toInt().toString() : '$floor';
        expect(s.deriveTier(asText), d.qualityTier, reason: '${s.id} ${d.grade}');
        expect(s.deriveTier(d.grade), d.qualityTier, reason: '${s.id} ${d.grade}');
      }
    }
  });

  test('85 % on the Canadian scale earns a bonus, not a penalty', () {
    const config = CalculatorConfig(
      gradingSystems: [],
      subjects: [],
      bonusFactors: [
        BonusFactor(factorType: 'grade_tier', factorKey: 'best', factorValue: 2),
        BonusFactor(factorType: 'grade_tier', factorKey: 'below', factorValue: -1),
      ],
    );
    final r = config.calculateSubjectBonus(ca, 7, 'semester_2', '85', 1);
    expect(r.tier, 'best');
    expect(r.bonus, 14);
  });

  group('regression: every other input scores exactly as before', () {
    for (final s in systems) {
      test(s.id, () {
        final inputs = [
          for (final d in s.gradeDefinitions) ...[d.grade, d.grade.toLowerCase(), ' ${d.grade} '],
          '0', '00', '01', '1', '2', '5', '7', '10', '15', '20', '50', '85', '100',
          '', 'x', 'A++', '1.5', '2,5', '-1', '101',
        ];
        for (final g in inputs) {
          final before = _previousDeriveTier(s, g);
          final banded = s.scaleType == 'percentage' && GradingSystem.percentValue(g) != null;
          final named = s.gradeDefinitions.any((d) => d.grade.toLowerCase() == g.trim().toLowerCase());
          if (banded && !named) continue; // the fix: covered above
          expect(s.deriveTier(g), before, reason: '${s.id} "$g"');
        }
      });
    }
  });
}
