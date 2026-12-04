import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../auth/providers/auth_provider.dart';
import '../../../api/services/grade_service.dart';
import '../../../core/trial/trial_mode.dart';
import '../../../core/trial/trial_store.dart';
import '../../../core/usage/usage_service.dart';
import '../../../models/term_result.dart';
import 'calculator_config_provider.dart';

/// The signed-in child's saved report cards; in trial mode the ones kept on this
/// device (bonus calculated here, uploaded after sign-up by TrialMigration).
class TermResultsNotifier extends AsyncNotifier<List<TermResult>> {
  @override
  Future<List<TermResult>> build() async {
    ref.watch(currentUserIdProvider);
    if (ref.watch(isTrialProvider)) {
      // Watched so subject names follow a language change.
      final config = await ref.watch(calculatorConfigProvider.future);
      return ref.read(trialStoreProvider).terms(config);
    }
    return _fetch();
  }

  bool get _trial => ref.read(isTrialProvider);
  TrialStore get _store => ref.read(trialStoreProvider);

  Future<List<TermResult>> _fetch() async {
    if (_trial) {
      final config = await ref.read(calculatorConfigProvider.future);
      return _store.terms(config);
    }
    final service = ref.read(gradeServiceProvider);
    return service.fetchTermResults();
  }

  Future<void> reload() async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(_fetch);
  }

  Future<void> deleteTerm(String id) async {
    if (_trial) {
      await _store.deleteTerm(id);
    } else {
      await ref.read(gradeServiceProvider).deleteTerm(id);
    }
    await reload();
  }

  Future<void> updateTermName(String id, String newName) async {
    final terms = state.value ?? [];
    final term = terms.where((t) => t.id == id).firstOrNull;
    if (term == null) return;
    if (_trial) {
      final record = _store.termRecords.where((r) => r['id'] == id).firstOrNull;
      if (record == null) return;
      await _store.saveTerm(
        id: id,
        gradingSystemId: record['gradingSystemId'] as String,
        classLevel: (record['classLevel'] as num).toInt(),
        termType: record['termType'] as String,
        schoolYear: record['schoolYear'] as String? ?? '',
        termName: newName.trim().isEmpty ? null : newName.trim(),
        subjects: (record['subjects'] as List).cast<Map<String, dynamic>>(),
      );
    } else {
      await ref.read(gradeServiceProvider).updateTermName(term: term, newName: newName);
    }
    await reload();
  }

  Future<void> updateTermGrades(String termId, List<Map<String, dynamic>> subjects) async {
    final terms = state.value ?? [];
    final term = terms.where((t) => t.id == termId).firstOrNull;
    if (term == null) return;
    if (_trial) {
      await _store.saveTerm(
        id: termId,
        gradingSystemId: term.gradingSystemId ?? '',
        classLevel: term.classLevel,
        termType: term.termType,
        schoolYear: term.schoolYear,
        termName: term.termName,
        subjects: subjects,
      );
    } else {
      await ref.read(gradeServiceProvider).updateTerm(term: term, subjects: subjects);
    }
    await reload();
  }

  Future<void> updateFullTerm({
    required String termId,
    required String gradingSystemId,
    required int classLevel,
    required String termType,
    required String schoolYear,
    String? termName,
    required List<Map<String, dynamic>> subjects,
  }) async {
    if (_trial) {
      await _store.saveTerm(
        id: termId,
        gradingSystemId: gradingSystemId,
        classLevel: classLevel,
        termType: termType,
        schoolYear: schoolYear,
        termName: termName,
        subjects: subjects,
      );
    } else {
      await ref
          .read(gradeServiceProvider)
          .updateFullTerm(
            termId: termId,
            gradingSystemId: gradingSystemId,
            classLevel: classLevel,
            termType: termType,
            schoolYear: schoolYear,
            termName: termName,
            subjects: subjects,
          );
    }
    await reload();
  }

  Future<String> saveTerm({
    required String gradingSystemId,
    required int classLevel,
    required String termType,
    required String schoolYear,
    String? termName,
    required List<Map<String, dynamic>> subjects,
  }) async {
    final String termId;
    if (_trial) {
      termId = await _store.saveTerm(
        gradingSystemId: gradingSystemId,
        classLevel: classLevel,
        termType: termType,
        schoolYear: schoolYear,
        termName: termName,
        subjects: subjects,
      );
      UsageService.instance.track('trial_save', props: {'mode': 'term'});
    } else {
      termId = await ref
          .read(gradeServiceProvider)
          .saveTerm(
            gradingSystemId: gradingSystemId,
            classLevel: classLevel,
            termType: termType,
            schoolYear: schoolYear,
            termName: termName,
            subjects: subjects,
          );
    }
    await reload();
    return termId;
  }
}

final termResultsProvider = AsyncNotifierProvider<TermResultsNotifier, List<TermResult>>(
  TermResultsNotifier.new,
);
