import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../auth/providers/auth_provider.dart';
import '../../../api/services/grade_service.dart';
import '../../../core/trial/trial_mode.dart';
import '../../../core/trial/trial_store.dart';
import '../../../core/usage/usage_service.dart';
import '../../../models/quick_grade.dart';
import 'calculator_config_provider.dart';

/// The signed-in child's grades from the server; in trial mode (nobody signed in)
/// the grades kept on this device, with the bonus calculated here.
class QuickGradesNotifier extends AsyncNotifier<List<QuickGrade>> {
  @override
  Future<List<QuickGrade>> build() async {
    ref.watch(currentUserIdProvider);
    if (ref.watch(isTrialProvider)) {
      // Watched so subject names follow a language change.
      final config = await ref.watch(calculatorConfigProvider.future);
      return ref.read(trialStoreProvider).quickGrades(config);
    }
    return _fetch();
  }

  bool get _trial => ref.read(isTrialProvider);

  Future<List<QuickGrade>> _fetch() async {
    if (_trial) {
      final config = await ref.read(calculatorConfigProvider.future);
      return ref.read(trialStoreProvider).quickGrades(config);
    }
    final service = ref.read(gradeServiceProvider);
    return service.fetchQuickGrades();
  }

  Future<void> reload() async {
    state = const AsyncValue.loading();
    state = await AsyncValue.guard(_fetch);
  }

  Future<void> addGrade({
    required String subjectId,
    required String gradingSystemId,
    required int classLevel,
    required String gradeValue,
    String? note,
  }) async {
    if (_trial) {
      await ref
          .read(trialStoreProvider)
          .addQuickGrade(
            subjectId: subjectId,
            gradingSystemId: gradingSystemId,
            classLevel: classLevel,
            gradeValue: gradeValue,
            note: note,
          );
      UsageService.instance.track('trial_save', props: {'mode': 'quick'});
    } else {
      await ref
          .read(gradeServiceProvider)
          .saveQuickGrade(
            subjectId: subjectId,
            gradingSystemId: gradingSystemId,
            classLevel: classLevel,
            gradeValue: gradeValue,
            note: note,
          );
    }
    await reload();
  }

  Future<void> deleteGrade(String id) async {
    if (_trial) {
      await ref.read(trialStoreProvider).deleteQuickGrade(id);
    } else {
      await ref.read(gradeServiceProvider).deleteQuickGrade(id);
    }
    await reload();
  }
}

final quickGradesProvider = AsyncNotifierProvider<QuickGradesNotifier, List<QuickGrade>>(
  QuickGradesNotifier.new,
);
