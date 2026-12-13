import 'dart:convert';
import 'dart:math';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../../models/calculator_config.dart';
import '../../models/quick_grade.dart';
import '../../models/term_result.dart';

/// Trial mode (growth plan B12): grades entered without an account stay on this device.
///
/// Stored as JSON in SharedPreferences (app-private storage), in the same shape the
/// server returns, so the existing models and screens read them unchanged. Nothing here
/// is sent anywhere until the person signs in with a child account; then
/// TrialMigration uploads it once and removes each entry that the server accepted.
class TrialStore {
  TrialStore(this._prefs);
  final SharedPreferences _prefs;

  static const _keyQuick = 'trial_quick_grades_v1';
  static const _keyTerms = 'trial_terms_v1';

  // ── Raw records (what gets uploaded) ──────────────────────────────────────

  List<Map<String, dynamic>> _read(String key) {
    final raw = _prefs.getString(key);
    if (raw == null || raw.isEmpty) return [];
    try {
      return (jsonDecode(raw) as List).cast<Map<String, dynamic>>();
    } catch (_) {
      return [];
    }
  }

  Future<void> _write(String key, List<Map<String, dynamic>> rows) =>
      rows.isEmpty ? _prefs.remove(key) : _prefs.setString(key, jsonEncode(rows));

  List<Map<String, dynamic>> get quickRecords => _read(_keyQuick);
  List<Map<String, dynamic>> get termRecords => _read(_keyTerms);
  bool get isEmpty => quickRecords.isEmpty && termRecords.isEmpty;

  static String newId() {
    final r = Random.secure();
    return 'local-${List.generate(16, (_) => r.nextInt(16).toRadixString(16)).join()}';
  }

  // ── Quick grades (Noten) ──────────────────────────────────────────────────

  Future<void> addQuickGrade({
    required String subjectId,
    required String gradingSystemId,
    required int classLevel,
    required String gradeValue,
    String? note,
  }) async {
    final rows = quickRecords
      ..add({
        'id': newId(),
        'subjectId': subjectId,
        'gradingSystemId': gradingSystemId,
        'classLevel': classLevel,
        'gradeValue': gradeValue,
        if (note != null && note.isNotEmpty) 'note': note,
        'gradedAt': DateTime.now().toUtc().toIso8601String(),
      });
    await _write(_keyQuick, rows);
  }

  Future<void> deleteQuickGrade(String id) =>
      _write(_keyQuick, quickRecords..removeWhere((r) => r['id'] == id));

  // ── Terms (Zeugnisse from the calculator) ─────────────────────────────────

  Future<String> saveTerm({
    String? id,
    required String gradingSystemId,
    required int classLevel,
    required String termType,
    required String schoolYear,
    String? termName,
    required List<Map<String, dynamic>> subjects,
  }) async {
    final rows = termRecords;
    final existing = id == null ? -1 : rows.indexWhere((r) => r['id'] == id);
    final record = <String, dynamic>{
      'id': existing >= 0 ? id : newId(),
      'gradingSystemId': gradingSystemId,
      'classLevel': classLevel,
      'termType': termType,
      'schoolYear': schoolYear,
      if (termName != null && termName.isNotEmpty) 'termName': termName,
      'subjects': subjects,
      'createdAt': existing >= 0
          ? rows[existing]['createdAt']
          : DateTime.now().toUtc().toIso8601String(),
    };
    if (existing >= 0) {
      rows[existing] = record;
    } else {
      rows.add(record);
    }
    await _write(_keyTerms, rows);
    return record['id'] as String;
  }

  Future<void> deleteTerm(String id) =>
      _write(_keyTerms, termRecords..removeWhere((r) => r['id'] == id));

  Future<void> clear() async {
    await _prefs.remove(_keyQuick);
    await _prefs.remove(_keyTerms);
  }

  // ── Views for the screens (bonus calculated on the device) ────────────────

  List<QuickGrade> quickGrades(CalculatorConfig config) {
    final list = quickRecords.map((r) {
      final system = _system(config, r['gradingSystemId'] as String?);
      final grade = r['gradeValue'] as String;
      final result = config.calculateSubjectBonus(
        system,
        (r['classLevel'] as num?)?.toInt() ?? 1,
        // The server's default for a quick grade without a term (calculateSingleGradeBonus).
        'semester_2',
        grade,
        1.0,
      );
      return QuickGrade(
        id: r['id'] as String,
        subjectId: r['subjectId'] as String,
        subjectNameMap: _names(config, r['subjectId'] as String),
        gradeValue: grade,
        gradeQualityTier: result.tier,
        bonusPoints: result.bonus,
        settlementStatus: 'pending',
        gradedAt: DateTime.parse(r['gradedAt'] as String),
      );
    }).toList()..sort((a, b) => b.gradedAt.compareTo(a.gradedAt));
    return list;
  }

  List<TermResult> terms(CalculatorConfig config) {
    final list = termRecords.map((r) {
      final system = _system(config, r['gradingSystemId'] as String?);
      final classLevel = (r['classLevel'] as num?)?.toInt() ?? 1;
      final termType = r['termType'] as String? ?? 'semester_1';
      var total = 0.0;
      final subjects = (r['subjects'] as List).cast<Map<String, dynamic>>().map((s) {
        final grade = s['grade'] as String;
        final weight = (s['weight'] as num?)?.toDouble() ?? 1.0;
        final res = config.calculateSubjectBonus(system, classLevel, termType, grade, weight);
        total += res.bonus;
        return SubjectResult(
          subjectId: s['subjectId'] as String,
          subjectNameMap: _names(config, s['subjectId'] as String),
          gradeValue: grade,
          gradeNormalized100: normalized100(system, grade),
          bonusPoints: res.bonus,
          gradeQualityTier: res.tier,
          weight: weight,
        );
      }).toList();
      final lettered = system.gradeDefinitions.any((d) => double.tryParse(d.grade) == null);
      return TermResult(
        id: r['id'] as String,
        schoolYear: r['schoolYear'] as String? ?? '',
        termType: termType,
        classLevel: classLevel,
        // As the server: negative subjects subtract, the total never goes below 0.
        totalBonusPoints: total < 0 ? 0 : total,
        status: 'active',
        termName: r['termName'] as String?,
        gradingSystemId: system.id,
        gradingSystemBestIsHighest: !system.isLowerBetter,
        gradingSystemScaleType: lettered ? 'letter' : 'numeric',
        gradingSystemMinValue: system.minGrade,
        gradingSystemMaxValue: system.maxGrade,
        gradingSystemDefinitions: system.gradeDefinitions
            .map(
              (d) => {
                'grade': d.grade,
                'normalized_100': d.normalized100,
                'quality_tier': d.qualityTier,
                'min_percent': d.minPercent,
              },
            )
            .toList(),
        createdAt: DateTime.parse(r['createdAt'] as String),
        subjects: subjects,
      );
    }).toList()..sort((a, b) => b.createdAt.compareTo(a.createdAt));
    return list;
  }

  static GradingSystem _system(CalculatorConfig config, String? id) =>
      config.gradingSystems.where((g) => g.id == id).firstOrNull ?? config.defaultGradingSystem;

  /// The subject's name in the current language; the config is already localized.
  static Map<String, dynamic> _names(CalculatorConfig config, String subjectId) {
    final name = config.subjects.where((s) => s.id == subjectId).firstOrNull?.name;
    return name == null ? {} : {'en': name};
  }

  /// 0–100, higher is better, for averages: the grade's definition, else linear on the scale.
  static double? normalized100(GradingSystem system, String grade) {
    final def = system.gradeDefinitions
        .where((d) => d.grade.toLowerCase() == grade.trim().toLowerCase())
        .firstOrNull;
    if (def?.normalized100 != null) return def!.normalized100;
    final v = double.tryParse(grade.replaceAll(',', '.'));
    final span = system.maxGrade - system.minGrade;
    if (v == null || span <= 0) return null;
    final n = system.isLowerBetter
        ? (system.maxGrade - v) / span * 100
        : (v - system.minGrade) / span * 100;
    return n.clamp(0, 100).toDouble();
  }
}

/// Overridden in main() with the loaded SharedPreferences.
final trialStoreProvider = Provider<TrialStore>((ref) => throw UnimplementedError());
