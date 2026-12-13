import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../api/services/grade_service.dart';
import '../../features/auth/providers/auth_provider.dart';
import '../usage/usage_service.dart';
import 'trial_store.dart';

/// True while nobody is signed in: the app runs in trial mode (B12) and keeps
/// everything on the device. False while the session is still being restored.
final isTrialProvider = Provider<bool>((ref) {
  final auth = ref.watch(authStateNotifierProvider);
  return !auth.isLoading && !(auth.value?.isAuthenticated ?? false);
});

/// After sign-in with a child account, uploads the trial grades once.
///
/// Each record is removed locally only after the server accepted it, so a failed
/// upload loses nothing: the rest stays on the device and the next sign-in or app
/// start tries again. A record the server refuses as an invalid grade (saved before
/// 2.0.8 checked grades on the device) can never move and is removed. Parent accounts don't take the trial data (grades belong to a
/// child); it stays on the device until a child account signs in here.
class TrialMigration {
  TrialMigration(this._store, this._grades);
  final TrialStore _store;
  final GradeService _grades;
  bool _running = false;

  /// Returns how many records moved into the account.
  Future<int> run() async {
    if (_running || _store.isEmpty) return 0;
    _running = true;
    var moved = 0;
    var dropped = 0;
    try {
      for (final t in _store.termRecords) {
        try {
          await _grades.saveTerm(
            gradingSystemId: t['gradingSystemId'] as String,
            classLevel: (t['classLevel'] as num).toInt(),
            termType: t['termType'] as String,
            schoolYear: t['schoolYear'] as String? ?? '',
            termName: t['termName'] as String?,
            subjects: (t['subjects'] as List).cast<Map<String, dynamic>>(),
          );
          await _store.deleteTerm(t['id'] as String);
          moved++;
        } on InvalidGradeException {
          await _store.deleteTerm(t['id'] as String);
          dropped++;
        } catch (e) {
          if (kDebugMode) debugPrint('[trial] term upload failed: $e');
        }
      }
      for (final q in _store.quickRecords) {
        try {
          await _grades.saveQuickGrade(
            subjectId: q['subjectId'] as String,
            gradingSystemId: q['gradingSystemId'] as String,
            classLevel: (q['classLevel'] as num).toInt(),
            gradeValue: q['gradeValue'] as String,
            note: q['note'] as String?,
          );
          await _store.deleteQuickGrade(q['id'] as String);
          moved++;
        } on InvalidGradeException {
          await _store.deleteQuickGrade(q['id'] as String);
          dropped++;
        } catch (e) {
          if (kDebugMode) debugPrint('[trial] grade upload failed: $e');
        }
      }
    } finally {
      _running = false;
    }
    if (moved > 0 || dropped > 0) {
      UsageService.instance.track(
        'trial_migrated',
        props: {
          'count': moved,
          'dropped': dropped,
          'result': _store.isEmpty ? 'ok' : 'partial',
        },
      );
    }
    return moved;
  }
}

final trialMigrationProvider = Provider<TrialMigration>(
  (ref) => TrialMigration(ref.read(trialStoreProvider), ref.read(gradeServiceProvider)),
);
