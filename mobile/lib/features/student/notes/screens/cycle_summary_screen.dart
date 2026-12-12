import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';
import 'package:bonifatus_mobile/l10n/app_localizations.dart';
import '../../../../core/theme/app_colors.dart';
import '../../../../core/theme/brand_colors.dart';
import '../../../../utils/format_utils.dart';
import '../../providers/quick_grades_provider.dart';
import '../../../../models/quick_grade.dart';

class CycleSummaryScreen extends ConsumerWidget {
  final String cycleId; // ISO week-start date "YYYY-MM-DD"

  const CycleSummaryScreen({super.key, required this.cycleId});

  DateTime? _parseWeekStart() {
    try {
      return DateTime.parse(cycleId);
    } catch (_) {
      return null;
    }
  }

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final l10n = AppLocalizations.of(context)!;
    final gradesAsync = ref.watch(quickGradesProvider);
    final weekStart = _parseWeekStart();

    return Scaffold(
      appBar: AppBar(
        elevation: 0,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new_rounded),
          onPressed: () => context.pop(),
        ),
        title: Text(
          l10n.cycleSummaryTitle,
          style: TextStyle(
            color: Theme.of(context).colorScheme.onSurface,
            fontWeight: FontWeight.w700,
            fontSize: 18,
          ),
        ),
      ),
      body: gradesAsync.when(
        loading: () => Center(
            child: CircularProgressIndicator(color: context.brand.accent)),
        error: (_, __) => Center(
          child: Text(l10n.cycleSummaryCouldNotLoad,
              style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant)),
        ),
        data: (allGrades) {
          List<QuickGrade> weekGrades;
          DateTime startDate;
          DateTime endDate;

          if (weekStart != null) {
            startDate = weekStart;
            endDate = weekStart.add(const Duration(days: 6));
            weekGrades = allGrades.where((g) {
              final d =
                  DateTime(g.gradedAt.year, g.gradedAt.month, g.gradedAt.day);
              final s = DateTime(
                  startDate.year, startDate.month, startDate.day);
              final e =
                  DateTime(endDate.year, endDate.month, endDate.day);
              return !d.isBefore(s) && !d.isAfter(e);
            }).toList()
              ..sort((a, b) => b.gradedAt.compareTo(a.gradedAt));
          } else {
            weekGrades = [...allGrades]
              ..sort((a, b) => b.gradedAt.compareTo(a.gradedAt));
            final now = DateTime.now();
            startDate = now.subtract(Duration(days: now.weekday - 1));
            endDate = startDate.add(const Duration(days: 6));
          }

          final totalPositive = weekGrades
              .where((g) => g.bonusPoints > 0)
              .fold<double>(0.0, (s, g) => s + g.bonusPoints);
          final netPts = weekGrades.fold<double>(0.0, (s, g) => s + g.bonusPoints);

          final fmt = DateFormat.yMMMd(Localizations.localeOf(context).languageCode);
          final startStr = fmt.format(startDate);
          final endStr = fmt.format(endDate);

          return SingleChildScrollView(
            padding: const EdgeInsets.all(20),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                _buildHeaderCard(
                  context,
                  cycleType: l10n.cycleSummaryWeekly,
                  startDate: startStr,
                  endDate: endStr,
                  totalPositive: totalPositive,
                  netPts: netPts,
                  positiveLabel: l10n.cycleSummaryPositive,
                  netLabel: l10n.cycleSummaryNet,
                ),
                const SizedBox(height: 24),
                Text(
                  l10n.cycleSummaryNotesInCycle,
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.w700,
                    color: Theme.of(context).colorScheme.onSurface,
                  ),
                ),
                const SizedBox(height: 12),
                if (weekGrades.isEmpty)
                  Center(
                    child: Padding(
                      padding: const EdgeInsets.symmetric(vertical: 24),
                      child: Text(
                        l10n.cycleSummaryNoGrades,
                        style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant),
                      ),
                    ),
                  )
                else
                  ...weekGrades.map(
                    (grade) => Padding(
                      padding: const EdgeInsets.only(bottom: 10),
                      child: _CycleNoteCard(grade: grade),
                    ),
                  ),
                const SizedBox(height: 40),
              ],
            ),
          );
        },
      ),
    );
  }

  Widget _buildHeaderCard(
    BuildContext context, {
    required String cycleType,
    required String startDate,
    required String endDate,
    required double totalPositive,
    required double netPts,
    required String positiveLabel,
    required String netLabel,
  }) {
    final l10n = AppLocalizations.of(context)!;
    final netColor = netPts >= 0 ? AppColors.tierBest : AppColors.tierBelow;
    final netBg =
        netPts >= 0 ? AppColors.tierBestLight : AppColors.tierBelowLight;

    return Container(
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        gradient: const LinearGradient(
          colors: [AppColors.primary, AppColors.secondary],
          begin: Alignment.topLeft,
          end: Alignment.bottomRight,
        ),
        borderRadius: BorderRadius.circular(20),
        boxShadow: [
          BoxShadow(
            color: AppColors.primary.withValues(alpha: 0.3),
            blurRadius: 16,
            offset: const Offset(0, 6),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 12, vertical: 5),
                decoration: BoxDecoration(
                  color: Colors.white.withValues(alpha: 0.2),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  cycleType,
                  style: const TextStyle(
                    color: Colors.white,
                    fontWeight: FontWeight.w600,
                    fontSize: 13,
                  ),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Text(
            '$startDate – $endDate',
            style: const TextStyle(color: Colors.white70, fontSize: 14),
          ),
          const SizedBox(height: 20),
          Row(
            children: [
              Expanded(
                child: _StatBox(
                  label: positiveLabel,
                  value: '+${totalPositive % 1 == 0 ? totalPositive.toInt() : totalPositive.toStringAsFixed(1)} ${l10n.ptsAbbr}',
                  valueColor: Colors.white,
                  bgColor: Colors.white.withValues(alpha: 0.15),
                ),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: _StatBox(
                  label: netLabel,
                  value: '${netPts % 1 == 0 ? netPts.toInt() : netPts.toStringAsFixed(1)} ${l10n.ptsAbbr}',
                  valueColor: netColor,
                  bgColor: netBg,
                ),
              ),
            ],
          ),
        ],
      ),
    );
  }
}

class _StatBox extends StatelessWidget {
  final String label;
  final String value;
  final Color valueColor;
  final Color bgColor;

  const _StatBox({
    required this.label,
    required this.value,
    required this.valueColor,
    required this.bgColor,
  });

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(12),
      ),
      child: Column(
        children: [
          Text(
            value,
            style: TextStyle(
              fontSize: 16,
              fontWeight: FontWeight.w800,
              color: valueColor,
            ),
          ),
          const SizedBox(height: 2),
          Text(
            label,
            style: TextStyle(
              fontSize: 11,
              color: valueColor.withValues(alpha: 0.7),
            ),
          ),
        ],
      ),
    );
  }
}

class _CycleNoteCard extends StatelessWidget {
  final QuickGrade grade;

  const _CycleNoteCard({required this.grade});

  @override
  Widget build(BuildContext context) {
    final tierColor = AppColors.tierColor(grade.gradeQualityTier);
    final tierColorLight = AppColors.tierColorLight(grade.gradeQualityTier);
    final dateStr = DateFormat.MMMd(Localizations.localeOf(context).languageCode).format(grade.gradedAt);

    return InkWell(
      onTap: () => context.push('/student/notes/detail/${grade.id}'),
      borderRadius: BorderRadius.circular(14),
      child: Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Theme.of(context).colorScheme.surface,
        borderRadius: BorderRadius.circular(14),
        boxShadow: [
          BoxShadow(
            color: Theme.of(context).colorScheme.shadow.withValues(alpha: 0.04),
            blurRadius: 6,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Row(
        children: [
          Container(
            width: 40,
            height: 40,
            decoration: BoxDecoration(
              color: tierColorLight,
              borderRadius: BorderRadius.circular(10),
            ),
            alignment: Alignment.center,
            child: Text(
              grade.gradeValue,
              style: TextStyle(
                fontSize: 18,
                fontWeight: FontWeight.w800,
                color: tierColor,
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(
                  grade.localizedName(Localizations.localeOf(context).languageCode, fallback: AppLocalizations.of(context)!.subjectFallback),
                  style: TextStyle(
                    fontWeight: FontWeight.w600,
                    fontSize: 14,
                    color: Theme.of(context).colorScheme.onSurface,
                  ),
                ),
                Text(
                  dateStr,
                  style: TextStyle(
                    fontSize: 12,
                    color: Theme.of(context).colorScheme.onSurfaceVariant,
                  ),
                ),
              ],
            ),
          ),
          Text(
            fmtBonusText(grade.bonusPoints, AppLocalizations.of(context)!.ptsAbbr),
            style: const TextStyle(
              fontSize: 14,
              fontWeight: FontWeight.w700,
              color: AppColors.tierBest,
            ),
          ),
        ],
      ),
      ),
    );
  }
}
