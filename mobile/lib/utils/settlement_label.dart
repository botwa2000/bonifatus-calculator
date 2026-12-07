import 'package:intl/intl.dart';

import '../l10n/app_localizations.dart';
import '../models/settlement_package.dart';
import 'term_type_utils.dart';

/// The package's title in the app's language.
///
/// The server's `label` is an English fallback; it is used only when the
/// structured fields needed to build a localized label are missing.
String settlementPackageLabel(
    AppLocalizations l10n, String locale, SettlementPackage pkg) {
  if (pkg.isReportCard) {
    if (pkg.termType == null || pkg.schoolYear == null) return pkg.label;
    return localizeTermLabel(l10n, pkg.termType!, pkg.schoolYear!, pkg.termName);
  }

  final start = DateTime.tryParse(pkg.periodStart ?? '');
  final end = DateTime.tryParse(pkg.periodEnd ?? '');
  if (start == null || end == null) return pkg.label;

  switch (pkg.periodUnit) {
    case 'monthly':
      return DateFormat.yMMMM(locale).format(start);
    case 'quarterly':
      // SHORTMONTHS is the in-sentence form ("Okt."); DateFormat.MMM() gives
      // the standalone one ("Okt"), which would not match the end date.
      final startMonth =
          DateFormat(null, locale).dateSymbols.SHORTMONTHS[start.month - 1];
      return '$startMonth – '
          '${DateFormat.yMMM(locale).format(end)}';
    case 'weekly':
      return '${DateFormat.MMMd(locale).format(start)} – '
          '${DateFormat.yMMMd(locale).format(end)}';
    default:
      return pkg.label;
  }
}
