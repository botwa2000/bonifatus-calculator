import 'package:bonifatus_mobile/l10n/app_localizations_de.dart';
import 'package:bonifatus_mobile/models/settlement_package.dart';
import 'package:bonifatus_mobile/utils/settlement_label.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:intl/date_symbol_data_local.dart';

SettlementPackage _pkg({
  String type = 'grade_period',
  String? periodUnit,
  String? periodStart,
  String? periodEnd,
  String? termType,
  String? termName,
  String? schoolYear,
}) =>
    SettlementPackage(
      type: type,
      id: 'x',
      label: 'English fallback',
      childId: 'c',
      childName: 'Maxim',
      itemCount: 1,
      totalPoints: 5,
      periodUnit: periodUnit,
      periodStart: periodStart,
      periodEnd: periodEnd,
      termType: termType,
      termName: termName,
      schoolYear: schoolYear,
      items: const [],
    );

void main() {
  final de = AppLocalizationsDe();
  setUpAll(() => initializeDateFormatting('de'));

  test('grade periods are labelled in the app language', () {
    expect(
        settlementPackageLabel(de, 'de',
            _pkg(periodUnit: 'monthly', periodStart: '2026-12-01', periodEnd: '2026-12-31')),
        'Dezember 2026');
    expect(
        settlementPackageLabel(de, 'de',
            _pkg(periodUnit: 'weekly', periodStart: '2026-11-30', periodEnd: '2026-12-06')),
        '30. Nov. – 6. Dez. 2026');
    expect(
        settlementPackageLabel(de, 'de',
            _pkg(periodUnit: 'quarterly', periodStart: '2026-10-01', periodEnd: '2026-12-31')),
        'Okt. – Dez. 2026');
  });

  test('report cards use the localized term type, or the custom term name', () {
    final rc = _pkg(type: 'report_card', termType: 'semester_2', schoolYear: '2025/26');
    expect(settlementPackageLabel(de, 'de', rc), '2025/26 · ${de.termTypeSemester2}');
    expect(
        settlementPackageLabel(de, 'de',
            _pkg(type: 'report_card', termType: 'semester_2', schoolYear: '2025/26', termName: 'Zeugnis Juli')),
        'Zeugnis Juli');
  });

  test('falls back to the server label without structured fields', () {
    expect(settlementPackageLabel(de, 'de', _pkg()), 'English fallback');
  });

  test('item counts and day counts are pluralized', () {
    expect(de.settlePackageItems(1), '1 Eintrag');
    expect(de.settlePackageItems(3), '3 Einträge');
    expect(de.insightsDaysAgo(1), 'vor 1 Tag');
    expect(de.insightsDaysAgo(3), 'vor 3 Tagen');
  });
}
