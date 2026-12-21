/// German Oberstufe points (0–15) → grade 1–6, as the KMK table does it
/// (Oberstufenvereinbarung, Anlage 4: N = 5 2/3 − E/180 with E = 60 · points,
/// i.e. (17 − points) / 3), cut off after one decimal and never rounded:
/// 11.4 points → 1.8. At best 1.0; 0 points is a 6 (Ziff. 9.2).
/// Same rule as the web (lib/tools/abitur.ts, noteFromAveragePoints).
double kmkGradeFromPoints(double points) {
  if (points.isNaN) return 6.0;
  final p = points.clamp(0.0, 15.0).toDouble();
  if (p == 0) return 6.0;
  // The tolerance keeps float noise from an exact boundary (11.6 → 1.8, not 1.7).
  final tenths = (((17.0 - p) * 10.0) / 3.0 + 1e-9).floor();
  return tenths.clamp(10, 60) / 10.0;
}

/// The "≈ 1.8" label shown next to a DE_GYMNASIUM points average.
String kmkGradeLabel(double points) =>
    '≈ ${kmkGradeFromPoints(points).toStringAsFixed(1)}';
