import 'package:flutter/material.dart';
import 'package:intl/intl.dart';
import '../core/theme/app_colors.dart';
import '../l10n/app_localizations.dart';

/// Format bonus points: show integer when whole number, one decimal otherwise.
/// e.g. 58.5 → "58.5", 60.0 → "60", 4.5 → "4.5"
String fmtPts(double pts) =>
    pts % 1 == 0 ? pts.toInt().toString() : pts.toStringAsFixed(1);

/// Points in the app language: the number with its unit in the right plural form.
extension PointsText on AppLocalizations {
  /// The number alone with the locale's decimal separator: "58,5".
  String pointsNumber(double pts) => localizeDecimal(fmtPts(pts), localeName);

  /// The unit alone, matching [pts]: "балл", "балла", "баллов".
  String pointsUnit(double pts) => ptsUnit(_pluralCount(pts));

  /// "56 pts", "1 pt", "56 баллов".
  String points(double pts) => '${pointsNumber(pts)} ${pointsUnit(pts)}';

  /// gen-l10n picks plural forms for whole numbers only, so a fraction borrows the count
  /// whose form it shares: 2 ("1.5 pts", "5,5 балла"), or in French its whole part ("1,5 pt").
  int _pluralCount(double pts) {
    final shown = double.parse(fmtPts(pts)).abs();
    if (shown % 1 == 0) return shown.toInt();
    return localeName.startsWith('fr') ? shown.truncate() : 2;
  }
}

/// Format bonus with correct sign: "+3 pts", "0 pts", "-1.5 pts"
String fmtBonusText(double bonus, AppLocalizations l10n) =>
    bonus > 0 ? '+${l10n.points(bonus)}' : l10n.points(bonus);

/// Color for a bonus value: green for positive, amber for zero, red for negative.
Color bonusColor(double bonus) {
  if (bonus > 0) return AppColors.success;
  if (bonus < 0) return AppColors.error;
  return AppColors.warning;
}

/// A number the models format with a "." decimal point ("1.71", "≈ 2.3"), shown with the
/// locale's separator ("1,71" in German). Letter grades and "—" pass through unchanged.
String localizeDecimal(String value, String locale) {
  final sep = NumberFormat.decimalPattern(locale).symbols.DECIMAL_SEP;
  if (sep == '.') return value;
  return value.replaceAllMapped(RegExp(r'(\d)\.(\d)'), (m) => '${m[1]}$sep${m[2]}');
}
