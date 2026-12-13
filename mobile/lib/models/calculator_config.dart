String _pickName(dynamic nameRaw, String locale) {
  if (nameRaw is String) return nameRaw;
  if (nameRaw is Map) {
    final v = nameRaw[locale] ?? nameRaw['en'] ?? nameRaw.values.firstOrNull;
    return v?.toString() ?? '';
  }
  return '';
}

class GradeDefinition {
  final String grade;
  final double? normalized100;
  final String? qualityTier;
  /// Lowest percentage of this grade's band, on percentage scales (grade_definitions
  /// min_percent): a typed percentage takes the tier of the grade whose band holds it.
  final double? minPercent;

  const GradeDefinition({
    required this.grade,
    this.normalized100,
    this.qualityTier,
    this.minPercent,
  });

  factory GradeDefinition.fromJson(Map<String, dynamic> json) {
    return GradeDefinition(
      grade: (json['grade'] ?? '').toString(),
      normalized100: (json['normalized_100'] as num?)?.toDouble(),
      qualityTier: json['quality_tier'] as String?,
      minPercent: (json['min_percent'] as num?)?.toDouble(),
    );
  }
}

class GradingSystem {
  final String id;
  final String name;
  final double minGrade;
  final double maxGrade;
  final bool isLowerBetter;
  final List<GradeDefinition> gradeDefinitions;
  /// 'numeric', 'letter' or 'percentage' (grading_systems.scale_type).
  final String? scaleType;

  const GradingSystem({
    required this.id,
    required this.name,
    required this.minGrade,
    required this.maxGrade,
    required this.isLowerBetter,
    this.gradeDefinitions = const [],
    this.scaleType,
  });

  factory GradingSystem.fromJson(Map<String, dynamic> json, {String locale = 'en'}) {
    final defsRaw = json['gradeDefinitions'] ?? json['grade_definitions'];
    final defs = defsRaw is List
        ? defsRaw
            .map((d) => GradeDefinition.fromJson(d as Map<String, dynamic>))
            .toList()
        : <GradeDefinition>[];

    return GradingSystem(
      id: json['id'] as String,
      name: _pickName(json['name'], locale),
      minGrade: ((json['minGrade'] ?? json['minValue']) as num?)?.toDouble() ?? 1.0,
      maxGrade: ((json['maxGrade'] ?? json['maxValue']) as num?)?.toDouble() ?? 6.0,
      isLowerBetter: json['isLowerBetter'] as bool? ??
          !(json['bestIsHighest'] as bool? ?? true),
      gradeDefinitions: defs,
      scaleType: json['scaleType'] as String?,
    );
  }

  static final _number = RegExp(r'^(\d{1,3}(?:\.\d+)?)\s*%?$');

  /// The grade as this system spells it, or null when the system has no such grade.
  ///
  /// Mirrors canonicalGrade in lib/calculator/grade-validation.ts, which the server
  /// applies to every saved grade: keep both in step. Case, leading zeros and a decimal
  /// comma don't matter ("a" → "A", "03" → "3", "5,5" → "5.5"). A percentage scale also
  /// takes a number from 0 to 100; a system without a grade list any number from its
  /// lowest to its highest grade.
  String? canonicalGrade(String input) {
    final cleaned = input
        .trim()
        .replaceFirst(',', '.')
        .replaceFirstMapped(RegExp(r'^0+([1-9])'), (m) => m[1]!);
    if (cleaned.isEmpty) return null;
    final lower = cleaned.toLowerCase();
    for (final d in gradeDefinitions) {
      if (d.grade.isNotEmpty && d.grade.toLowerCase() == lower) return d.grade;
    }
    final m = _number.firstMatch(cleaned);
    if (m == null) return null;
    final value = double.parse(m[1]!);
    String fmt(double v) => v == v.truncateToDouble() ? v.toInt().toString() : v.toString();
    if (scaleType == 'percentage') {
      return value >= 0 && value <= 100 ? fmt(value) : null;
    }
    if (gradeDefinitions.isEmpty) {
      final lo = minGrade < maxGrade ? minGrade : maxGrade;
      final hi = minGrade < maxGrade ? maxGrade : minGrade;
      return value >= lo && value <= hi ? fmt(value) : null;
    }
    return null;
  }

  // Ordered grade values for display (best first)
  List<String> get gradeValues {
    if (gradeDefinitions.isNotEmpty) {
      return gradeDefinitions.map((d) => d.grade).toList();
    }
    final values = <String>[];
    if (isLowerBetter) {
      for (var i = minGrade.toInt(); i <= maxGrade.toInt(); i++) {
        values.add(i.toString());
      }
    } else {
      for (var i = maxGrade.toInt(); i >= minGrade.toInt(); i--) {
        values.add(i.toString());
      }
    }
    return values;
  }

  static const _tiers = {'best', 'second', 'third', 'below'};

  /// The number a percentage input stands for, or null when it is none from 0 to 100.
  static double? percentValue(String input) {
    final cleaned = input
        .trim()
        .replaceFirst(',', '.')
        .replaceFirstMapped(RegExp(r'^0+([1-9])'), (m) => m[1]!);
    final m = _number.firstMatch(cleaned);
    if (m == null) return null;
    final value = double.parse(m[1]!);
    return value >= 0 && value <= 100 ? value : null;
  }

  /// Tier of a percentage by the system's bands; null when the system has none.
  String? tierForPercent(double value) {
    GradeDefinition? found;
    for (final d in gradeDefinitions) {
      final min = d.minPercent;
      if (min == null || !_tiers.contains(d.qualityTier) || min > value) continue;
      if (found == null || min > found.minPercent!) found = d;
    }
    return found?.qualityTier;
  }

  /// The grade's quality tier (best / second / third / below), which sets its bonus.
  ///
  /// Mirrors deriveTier in lib/calculator/tier.ts, which the server scores with: keep
  /// both in step. A grade the system names has the tier of its definition. On a
  /// percentage scale a number from 0 to 100 is scored by value bands: each grade covers
  /// from its min_percent up to the next better grade's, and the number takes the tier of
  /// the grade whose band holds it.
  String deriveTier(String grade) {
    if (gradeDefinitions.isNotEmpty) {
      final cleaned = grade.trim();
      final def = gradeDefinitions.where(
        (d) => d.grade.toLowerCase() == cleaned.toLowerCase(),
      ).firstOrNull;
      if (def != null) return def.qualityTier ?? 'below';
      if (scaleType == 'percentage') {
        final value = percentValue(grade);
        if (value != null) return tierForPercent(value) ?? 'below';
      }
      return 'below';
    }
    // Numeric fallback
    final value = double.tryParse(grade);
    if (value == null) return 'below';
    if (isLowerBetter) {
      if (value <= 1.5) return 'best';
      if (value <= 2.5) return 'second';
      if (value <= 3.5) return 'third';
      return 'below';
    } else {
      if (value >= 85) return 'best';
      if (value >= 70) return 'second';
      if (value >= 50) return 'third';
      return 'below';
    }
  }
}

class BonusFactor {
  final String factorType;
  final String factorKey;
  final double factorValue;

  const BonusFactor({
    required this.factorType,
    required this.factorKey,
    required this.factorValue,
  });

  factory BonusFactor.fromJson(Map<String, dynamic> json) {
    return BonusFactor(
      factorType: json['factorType'] as String,
      factorKey: json['factorKey'] as String,
      factorValue: (json['factorValue'] as num).toDouble(),
    );
  }
}

class TermTypeItem {
  final String code;
  final String group;
  final String name;

  const TermTypeItem({
    required this.code,
    required this.group,
    required this.name,
  });

  factory TermTypeItem.fromJson(Map<String, dynamic> json, {String locale = 'en'}) {
    return TermTypeItem(
      code: json['code'] as String,
      group: (json['group'] as String?) ?? '',
      name: _pickName(json['name'], locale),
    );
  }
}

class CategoryItem {
  final String id;
  final String code;
  final String name;

  const CategoryItem({
    required this.id,
    required this.code,
    required this.name,
  });

  factory CategoryItem.fromJson(Map<String, dynamic> json, {String locale = 'en'}) {
    return CategoryItem(
      id: json['id'] as String,
      code: (json['code'] as String?) ?? '',
      name: _pickName(json['name'], locale),
    );
  }
}

class SubjectItem {
  final String id;
  final String name;
  final bool isCoreSubject;
  final String? categoryId;

  const SubjectItem({
    required this.id,
    required this.name,
    required this.isCoreSubject,
    this.categoryId,
  });

  factory SubjectItem.fromJson(Map<String, dynamic> json, {String locale = 'en'}) {
    return SubjectItem(
      id: json['id'] as String,
      name: _pickName(json['name'], locale),
      isCoreSubject: json['isCoreSubject'] as bool? ??
          json['is_core_subject'] as bool? ??
          false,
      categoryId: (json['categoryId'] ?? json['category_id']) as String?,
    );
  }
}

class CalculatorConfig {
  final List<GradingSystem> gradingSystems;
  final List<SubjectItem> subjects;
  final List<CategoryItem> categories;
  final List<BonusFactor> bonusFactors;
  final List<TermTypeItem> termTypes;

  const CalculatorConfig({
    required this.gradingSystems,
    required this.subjects,
    this.categories = const [],
    this.bonusFactors = const [],
    this.termTypes = const [],
  });

  factory CalculatorConfig.fromJson(Map<String, dynamic> json, {String locale = 'en'}) {
    final termTypesRaw = json['termTypes'];
    List<TermTypeItem> termTypes = [];
    if (termTypesRaw is Map) {
      final typesList = termTypesRaw['types'] as List<dynamic>?;
      if (typesList != null) {
        termTypes = typesList
            .map((t) => TermTypeItem.fromJson(t as Map<String, dynamic>, locale: locale))
            .toList();
      }
    }

    final defaults = (json['bonusFactorDefaults'] as List<dynamic>? ?? [])
        .map((f) => BonusFactor.fromJson(f as Map<String, dynamic>))
        .toList();

    // Merge parent-specific overrides on top of global defaults so local
    // bonus preview reflects the parent's configured multipliers.
    final overrides = (json['bonusFactorOverrides'] as List<dynamic>? ?? [])
        .map((f) => BonusFactor.fromJson(f as Map<String, dynamic>))
        .toList();
    final overrideKeys = {for (final o in overrides) '${o.factorType}:${o.factorKey}': o};
    final mergedFactors = [
      ...defaults.map((d) => overrideKeys['${d.factorType}:${d.factorKey}'] ?? d),
      ...overrides.where((o) => !defaults.any(
            (d) => d.factorType == o.factorType && d.factorKey == o.factorKey,
          )),
    ];

    return CalculatorConfig(
      gradingSystems: (json['gradingSystems'] as List<dynamic>? ?? [])
          .map((g) => GradingSystem.fromJson(g as Map<String, dynamic>, locale: locale))
          .toList(),
      subjects: (json['subjects'] as List<dynamic>? ?? [])
          .map((s) => SubjectItem.fromJson(s as Map<String, dynamic>, locale: locale))
          .toList(),
      categories: (json['categories'] as List<dynamic>? ?? [])
          .map((c) => CategoryItem.fromJson(c as Map<String, dynamic>, locale: locale))
          .toList(),
      bonusFactors: mergedFactors,
      termTypes: termTypes,
    );
  }

  GradingSystem get defaultGradingSystem => gradingSystems.isNotEmpty
      ? gradingSystems.first
      : const GradingSystem(
          id: 'de-standard',
          name: '',
          minGrade: 1,
          maxGrade: 6,
          isLowerBetter: true,
        );

  List<TermTypeItem> get effectiveTermTypes =>
      termTypes.isNotEmpty
          ? termTypes
          : const [
              TermTypeItem(code: 'semester_1', group: 'semester', name: ''),
              TermTypeItem(code: 'semester_2', group: 'semester', name: ''),
            ];

  // Calculate per-subject bonus using DB factors
  double getFactorValue(String type, String key, double fallback) {
    return bonusFactors
            .where((f) => f.factorType == type && f.factorKey == key)
            .map((f) => f.factorValue)
            .firstOrNull ??
        fallback;
  }

  SubjectBonusResult calculateSubjectBonus(
    GradingSystem system,
    int classLevel,
    String termType,
    String grade,
    double weight,
  ) {
    final tier = system.deriveTier(grade);
    final classLevelFactor =
        getFactorValue('class_level', 'class_$classLevel', classLevel.toDouble());
    final termFactor = getFactorValue('term_type', termType, 1.0);
    final gradeFactor = getFactorValue('grade_tier', tier, 0.0);
    final bonus = classLevelFactor * termFactor * gradeFactor * weight;
    return SubjectBonusResult(tier: tier, bonus: bonus);
  }

  static CalculatorConfig get fallback => const CalculatorConfig(
        gradingSystems: [
          GradingSystem(
            id: 'de-standard',
            name: '',
            minGrade: 1,
            maxGrade: 6,
            isLowerBetter: true,
          ),
        ],
        subjects: [],
        bonusFactors: [
          BonusFactor(factorType: 'grade_tier', factorKey: 'best', factorValue: 2.0),
          BonusFactor(factorType: 'grade_tier', factorKey: 'second', factorValue: 1.0),
          BonusFactor(factorType: 'grade_tier', factorKey: 'third', factorValue: 0.0),
          BonusFactor(factorType: 'grade_tier', factorKey: 'below', factorValue: -1.0),
          BonusFactor(factorType: 'term_type', factorKey: 'semester_1', factorValue: 0.5),
          BonusFactor(factorType: 'term_type', factorKey: 'semester_2', factorValue: 1.0),
        ],
      );
}

class SubjectBonusResult {
  final String tier;
  final double bonus;

  const SubjectBonusResult({required this.tier, required this.bonus});
}
