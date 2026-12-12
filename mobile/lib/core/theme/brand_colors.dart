import 'package:flutter/material.dart';

import 'app_colors.dart';

/// Brand indigo as text, icon and container colours, per light/dark mode.
///
/// [AppColors.primary] (indigo-600) is a fill colour: white text on it reads well in both
/// modes, but as text or an icon on a dark card it has about 2.3:1 contrast. Anything
/// drawn *in* indigo on a surface (labels, badges, icons, borders, selected states) uses
/// [accent]; tinted pill/circle backgrounds use [accentContainer].
@immutable
class BrandColors extends ThemeExtension<BrandColors> {
  const BrandColors({
    required this.accent,
    required this.accentContainer,
    required this.accentAlt,
  });

  /// Indigo for text, icons, borders and selected states on a surface.
  final Color accent;

  /// Background of indigo badges, avatars and icon circles; [accent] on top.
  final Color accentContainer;

  /// The lighter "second tier" indigo as text (e.g. the grade-period badge).
  final Color accentAlt;

  static const light = BrandColors(
    accent: AppColors.primary, // indigo-600
    accentContainer: AppColors.primaryLight, // indigo-50
    accentAlt: AppColors.tierSecond, // indigo-500
  );

  static const dark = BrandColors(
    accent: Color(0xFFA5B4FC), // indigo-300: ~7.3:1 on darkSurface
    accentContainer: Color(0xFF312E81), // indigo-900: accent on it ~5.7:1
    accentAlt: Color(0xFF818CF8), // indigo-400: ~4.9:1 on darkSurface
  );

  @override
  BrandColors copyWith({Color? accent, Color? accentContainer, Color? accentAlt}) =>
      BrandColors(
        accent: accent ?? this.accent,
        accentContainer: accentContainer ?? this.accentContainer,
        accentAlt: accentAlt ?? this.accentAlt,
      );

  @override
  BrandColors lerp(ThemeExtension<BrandColors>? other, double t) {
    if (other is! BrandColors) return this;
    return BrandColors(
      accent: Color.lerp(accent, other.accent, t)!,
      accentContainer: Color.lerp(accentContainer, other.accentContainer, t)!,
      accentAlt: Color.lerp(accentAlt, other.accentAlt, t)!,
    );
  }
}

extension BrandColorsContext on BuildContext {
  /// The current mode's [BrandColors]. Falls back by brightness when the theme in scope
  /// was not built by AppTheme (a bare MaterialApp in a widget test, a local Theme).
  BrandColors get brand {
    final theme = Theme.of(this);
    return theme.extension<BrandColors>() ??
        (theme.brightness == Brightness.dark ? BrandColors.dark : BrandColors.light);
  }
}
