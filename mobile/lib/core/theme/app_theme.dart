import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'app_colors.dart';
import 'brand_colors.dart';

export 'brand_colors.dart';

/// The colours that differ between light and dark mode. Everything else in the theme
/// is built once in [AppTheme._build], so both modes always define the same component
/// themes. (They used to be two hand-kept copies; dark lacked several component themes,
/// so its buttons looked different and switching modes broke the theme animation.)
class _Palette {
  const _Palette({
    required this.brightness,
    required this.background,
    required this.surface,
    required this.surfaceVariant,
    required this.border,
    required this.text,
    required this.textSecondary,
    required this.textMuted,
    required this.chipSelected,
    required this.chipText,
    required this.shadow,
    required this.navElevation,
    required this.overlayStyle,
    required this.brand,
  });

  final Brightness brightness;
  final Color background;
  final Color surface;
  final Color surfaceVariant;
  final Color border;
  final Color text;
  final Color textSecondary;
  final Color textMuted;
  final Color chipSelected;
  final Color chipText;
  final Color shadow;
  final double navElevation;
  final SystemUiOverlayStyle overlayStyle;
  final BrandColors brand;
}

class AppTheme {
  AppTheme._();

  static const _textTheme = TextTheme(
    displayLarge: TextStyle(fontSize: 32, fontWeight: FontWeight.w700, letterSpacing: -0.5),
    headlineMedium: TextStyle(fontSize: 24, fontWeight: FontWeight.w700, letterSpacing: -0.3),
    titleLarge: TextStyle(fontSize: 18, fontWeight: FontWeight.w600),
    titleMedium: TextStyle(fontSize: 16, fontWeight: FontWeight.w600),
    bodyLarge: TextStyle(fontSize: 16, fontWeight: FontWeight.w400),
    bodyMedium: TextStyle(fontSize: 14, fontWeight: FontWeight.w400),
    labelLarge: TextStyle(fontSize: 14, fontWeight: FontWeight.w600, letterSpacing: 0.1),
    labelSmall: TextStyle(fontSize: 11, fontWeight: FontWeight.w500, letterSpacing: 0.4),
  );

  static const _lightPalette = _Palette(
    brightness: Brightness.light,
    background: AppColors.neutral50,
    surface: AppColors.white,
    surfaceVariant: AppColors.neutral100,
    border: AppColors.neutral200,
    text: AppColors.neutral900,
    textSecondary: AppColors.neutral600,
    textMuted: AppColors.neutral400,
    chipSelected: AppColors.primaryLight,
    chipText: AppColors.neutral700,
    shadow: AppColors.neutral200,
    navElevation: 8,
    overlayStyle: SystemUiOverlayStyle.dark,
    brand: BrandColors.light,
  );

  static const _darkPalette = _Palette(
    brightness: Brightness.dark,
    background: AppColors.darkBg,
    surface: AppColors.darkSurface,
    surfaceVariant: AppColors.darkSurface2,
    border: AppColors.darkSurface2,
    text: AppColors.darkText,
    textSecondary: AppColors.darkTextSecondary,
    textMuted: AppColors.darkTextSecondary,
    chipSelected: Color(0xFF3730A3), // indigo-800: selected chip on dark surfaces
    chipText: AppColors.darkText,
    shadow: Colors.black26,
    navElevation: 0,
    overlayStyle: SystemUiOverlayStyle.light,
    brand: BrandColors.dark,
  );

  static ThemeData get light => _build(_lightPalette);
  static ThemeData get dark => _build(_darkPalette);

  static ThemeData _build(_Palette p) {
    final base = ThemeData(
      useMaterial3: true,
      brightness: p.brightness,
      colorScheme: ColorScheme.fromSeed(
        seedColor: AppColors.primary,
        brightness: p.brightness,
        // The brand colours replace the seed's tones in both modes, so their "on" colours
        // must be set too: the dark scheme's defaults are dark tones meant for a light
        // primary and made text on FilledButtons unreadable in dark mode.
        primary: AppColors.primary,
        onPrimary: AppColors.white,
        secondary: AppColors.secondary,
        onSecondary: AppColors.white,
        error: AppColors.error,
        onError: AppColors.white,
        surface: p.surface,
        primaryContainer: p.brand.accentContainer,
        onPrimaryContainer: p.brand.accent,
      ),
      // Light mode keeps Material's default text colour; dark mode sets its own.
      textTheme: p.brightness == Brightness.dark
          ? _textTheme.apply(bodyColor: p.text, displayColor: p.text)
          : _textTheme,
    );
    // Component text styles come from the merged theme text styles (not from the raw
    // _textTheme): a raw style has inherit: true, the merged ones inherit: false, and
    // TextStyle.lerp fails between the two when the mode changes.
    final t = base.textTheme;
    final radius12 = BorderRadius.circular(12);

    return base.copyWith(
      extensions: [p.brand],
      scaffoldBackgroundColor: p.background,
      appBarTheme: AppBarTheme(
        backgroundColor: p.surface,
        foregroundColor: p.text,
        elevation: 0,
        scrolledUnderElevation: 1,
        shadowColor: p.shadow,
        titleTextStyle: t.titleLarge?.copyWith(color: p.text),
        systemOverlayStyle: p.overlayStyle,
      ),
      bottomNavigationBarTheme: BottomNavigationBarThemeData(
        backgroundColor: p.surface,
        selectedItemColor: p.brand.accent,
        unselectedItemColor: p.textMuted,
        elevation: p.navElevation,
        type: BottomNavigationBarType.fixed,
        selectedLabelStyle: t.labelSmall?.copyWith(fontWeight: FontWeight.w600, letterSpacing: 0),
        unselectedLabelStyle: t.labelSmall?.copyWith(letterSpacing: 0),
      ),
      cardTheme: CardThemeData(
        color: p.surface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: BorderSide(color: p.border),
        ),
      ),
      inputDecorationTheme: InputDecorationTheme(
        filled: true,
        fillColor: p.brightness == Brightness.light ? p.surface : p.surfaceVariant,
        border: OutlineInputBorder(borderRadius: radius12, borderSide: BorderSide(color: p.border)),
        enabledBorder:
            OutlineInputBorder(borderRadius: radius12, borderSide: BorderSide(color: p.border)),
        focusedBorder: OutlineInputBorder(
          borderRadius: radius12,
          borderSide: BorderSide(color: p.brand.accent, width: 2),
        ),
        errorBorder: OutlineInputBorder(
          borderRadius: radius12,
          borderSide: const BorderSide(color: AppColors.error),
        ),
        contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 14),
        labelStyle: t.bodyMedium?.copyWith(color: p.textSecondary),
        hintStyle: t.bodyMedium?.copyWith(color: p.textMuted),
      ),
      elevatedButtonTheme: ElevatedButtonThemeData(
        style: ElevatedButton.styleFrom(
          backgroundColor: AppColors.primary,
          foregroundColor: AppColors.white,
          minimumSize: const Size(double.infinity, 48),
          shape: RoundedRectangleBorder(borderRadius: radius12),
          textStyle: t.labelLarge,
          elevation: 0,
        ),
      ),
      outlinedButtonTheme: OutlinedButtonThemeData(
        style: OutlinedButton.styleFrom(
          foregroundColor: p.brand.accent,
          minimumSize: const Size(double.infinity, 48),
          side: BorderSide(color: p.brand.accent),
          shape: RoundedRectangleBorder(borderRadius: radius12),
          textStyle: t.labelLarge,
        ),
      ),
      textButtonTheme: TextButtonThemeData(
        style: TextButton.styleFrom(
          foregroundColor: p.brand.accent,
          textStyle: t.labelLarge,
        ),
      ),
      chipTheme: ChipThemeData(
        backgroundColor: p.surfaceVariant,
        selectedColor: p.chipSelected,
        labelStyle: t.labelSmall?.copyWith(color: p.chipText),
        side: BorderSide.none,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
      ),
      dividerTheme: DividerThemeData(color: p.border, thickness: 1, space: 1),
      listTileTheme: ListTileThemeData(
        minVerticalPadding: 12,
        shape: RoundedRectangleBorder(borderRadius: radius12),
      ),
      snackBarTheme: SnackBarThemeData(
        behavior: SnackBarBehavior.floating,
        shape: RoundedRectangleBorder(borderRadius: radius12),
      ),
    );
  }
}
