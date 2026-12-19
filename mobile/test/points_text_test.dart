import 'dart:ui';

import 'package:bonifatus_mobile/l10n/app_localizations.dart';
import 'package:bonifatus_mobile/utils/format_utils.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  AppLocalizations l10n(String code) => lookupAppLocalizations(Locale(code));

  test('Russian points take the right plural form', () {
    final ru = l10n('ru');
    final expected = {
      0.0: '0 баллов',
      1.0: '1 балл',
      2.0: '2 балла',
      4.0: '4 балла',
      5.0: '5 баллов',
      11.0: '11 баллов',
      12.0: '12 баллов',
      21.0: '21 балл',
      22.0: '22 балла',
      56.0: '56 баллов',
      111.0: '111 баллов',
      146.0: '146 баллов',
      1.5: '1,5 балла',
      5.5: '5,5 балла',
      -3.0: '-3 балла',
    };
    expected.forEach((pts, text) => expect(ru.points(pts), text));
    expect(fmtBonusText(8, ru), '+8 баллов');
    expect(fmtBonusText(0, ru), '0 баллов');
    expect(ru.childrenPtsPending(ru.points(56)), '56 баллов ожидается');
  });

  test('every language has a singular and a plural', () {
    const expected = {
      'en': ['1 pt', '2 pts', '1.5 pts'],
      'de': ['1 Pkt.', '2 Pkt.', '1,5 Pkt.'],
      'es': ['1 pt', '2 pts', '1,5 pts'],
      'fr': ['1 pt', '2 pts', '1,5 pt'],
      'it': ['1 pt', '2 pts', '1,5 pts'],
      'ru': ['1 балл', '2 балла', '1,5 балла'],
    };
    expect(expected.keys.toSet(),
        AppLocalizations.supportedLocales.map((l) => l.languageCode).toSet());
    expected.forEach((code, texts) =>
        expect([1.0, 2.0, 1.5].map(l10n(code).points).toList(), texts));
  });
}
