import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import 'package:intl/intl.dart';
import 'package:bonifatus_mobile/l10n/app_localizations.dart';
import '../../../utils/format_utils.dart';
import '../../../core/theme/app_colors.dart';
import '../../../core/theme/brand_colors.dart';
import '../../auth/providers/auth_provider.dart';
import '../../../core/trial/trial_mode.dart';
import '../../../core/trial/trial_prompt.dart';
import '../providers/quick_grades_provider.dart';
import '../providers/term_results_provider.dart';
import 'profile_completion_banner.dart';
import '../../../../models/quick_grade.dart';
import '../../../../models/term_result.dart';
import '../../../../utils/term_type_utils.dart';

class StudentDashboardScreen extends ConsumerWidget {
  const StudentDashboardScreen({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final l10n = AppLocalizations.of(context)!;
    final authAsync = ref.watch(authStateNotifierProvider);
    final trial = ref.watch(isTrialProvider);
    final userName = authAsync.value?.name ?? l10n.registerRoleStudentTitle;
    final gradesAsync = ref.watch(quickGradesProvider);
    final termsAsync = ref.watch(termResultsProvider);

    return Scaffold(
      floatingActionButton: FloatingActionButton(
        backgroundColor: AppColors.primary,
        foregroundColor: AppColors.white,
        onPressed: () => context.push('/student/notes/capture'),
        child: const Icon(Icons.camera_alt_rounded),
      ),
      body: SafeArea(
        child: RefreshIndicator(
          onRefresh: () async {
            await Future.wait([
              ref.read(quickGradesProvider.notifier).reload(),
              ref.read(termResultsProvider.notifier).reload(),
            ]);
          },
          child: CustomScrollView(
            slivers: [
              SliverToBoxAdapter(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(20, 24, 20, 0),
                  child: _buildHeader(context, l10n, userName, trial: trial),
                ),
              ),
              // First run (nothing recorded yet): lead straight to the two
              // actions that make Bonifatus useful, ahead of the profile
              // checklist. 2026-11 stats: 5 child sign-ups, 0 grades, 0 parents.
              if ((gradesAsync.value?.isEmpty ?? false) &&
                  (termsAsync.value?.isEmpty ?? false))
                SliverToBoxAdapter(
                  child: Padding(
                    padding: const EdgeInsets.fromLTRB(20, 20, 20, 0),
                    child: _GetStartedCard(trial: trial),
                  ),
                ),
              // Trial mode (B12): no profile to complete; instead what an account adds.
              if (trial)
                const SliverToBoxAdapter(
                  child: Padding(
                    padding: EdgeInsets.fromLTRB(20, 20, 20, 0),
                    child: TrialAccountCard(),
                  ),
                )
              else
                const SliverToBoxAdapter(child: ProfileCompletionBanner()),
              SliverToBoxAdapter(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(20, 20, 20, 0),
                  child: _HeroCard(grades: gradesAsync.value ?? []),
                ),
              ),
              SliverToBoxAdapter(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(20, 28, 20, 10),
                  child: _buildSectionTitle(context, l10n.dashboardRecentNotes),
                ),
              ),
              SliverToBoxAdapter(
                child: _buildRecentNotes(context, l10n, gradesAsync),
              ),
              SliverToBoxAdapter(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(20, 28, 20, 10),
                  child: _buildSectionTitle(context, l10n.dashboardSavedResults),
                ),
              ),
              SliverToBoxAdapter(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(20, 0, 20, 0),
                  child: _buildSavedResults(context, l10n, termsAsync),
                ),
              ),
              SliverToBoxAdapter(
                child: Padding(
                  padding: const EdgeInsets.fromLTRB(20, 20, 20, 32),
                  child: OutlinedButton.icon(
                    onPressed: () => context.go('/student/calculator'),
                    icon: const Icon(Icons.calculate_rounded),
                    label: Text(l10n.dashboardQuickCalculate),
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  Widget _buildHeader(BuildContext context, AppLocalizations l10n, String name, {bool trial = false}) {
    return Row(
      mainAxisAlignment: MainAxisAlignment.spaceBetween,
      crossAxisAlignment: CrossAxisAlignment.center,
      children: [
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                trial ? l10n.trialHomeTitle : l10n.dashboardHiName(name),
                style: Theme.of(context).textTheme.headlineMedium?.copyWith(
                      color: Theme.of(context).colorScheme.onSurface,
                    ),
              ),
              const SizedBox(height: 4),
              Text(
                l10n.dashboardSubtitle,
                style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                      color: Theme.of(context).colorScheme.onSurfaceVariant,
                    ),
              ),
            ],
          ),
        ),
        const SizedBox(width: 12),
        GestureDetector(
          onTap: () => context.push('/student/settings'),
          child: CircleAvatar(
            backgroundColor: context.brand.accentContainer,
            radius: 22,
            child: Icon(
              Icons.person_rounded,
              color: context.brand.accent,
              size: 24,
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildSectionTitle(BuildContext context, String title) {
    return Text(
      title,
      style: Theme.of(context).textTheme.titleMedium?.copyWith(
            color: Theme.of(context).colorScheme.onSurface,
          ),
    );
  }

  Widget _buildRecentNotes(
      BuildContext context, AppLocalizations l10n, AsyncValue<List<QuickGrade>> gradesAsync) {
    return gradesAsync.when(
      loading: () => SizedBox(
        height: 116,
        child: Center(
            child: CircularProgressIndicator(color: context.brand.accent)),
      ),
      error: (_, __) => SizedBox(
        height: 60,
        child: Center(
          child: Text(l10n.dashboardCouldNotLoadNotes,
              style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant)),
        ),
      ),
      data: (grades) {
        if (grades.isEmpty) {
          return SizedBox(
            height: 60,
            child: Center(
              child: Text(l10n.dashboardNoNotesYet,
                  style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant)),
            ),
          );
        }

        final sorted = [...grades]
          ..sort((a, b) => b.gradedAt.compareTo(a.gradedAt));
        final recent = sorted.take(5).toList();

        return SizedBox(
          height: 116,
          child: ListView.separated(
            scrollDirection: Axis.horizontal,
            padding: const EdgeInsets.symmetric(horizontal: 20),
            itemCount: recent.length,
            separatorBuilder: (_, __) => const SizedBox(width: 12),
            itemBuilder: (context, index) {
              final grade = recent[index];
              final color = AppColors.tierColor(grade.gradeQualityTier);
              final lightColor =
                  AppColors.tierColorLight(grade.gradeQualityTier);
              return GestureDetector(
                onTap: () => context.push('/student/notes/detail/${grade.id}'),
                child: Container(
                width: 148,
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: Theme.of(context).colorScheme.surface,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: Theme.of(context).colorScheme.outlineVariant),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Text(
                      grade.localizedName(Localizations.localeOf(context).languageCode, fallback: l10n.subjectFallback),
                      style:
                          Theme.of(context).textTheme.labelLarge?.copyWith(
                                color: Theme.of(context).colorScheme.onSurface,
                              ),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    Row(
                      mainAxisAlignment: MainAxisAlignment.spaceBetween,
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Container(
                          padding: const EdgeInsets.symmetric(
                              horizontal: 8, vertical: 4),
                          decoration: BoxDecoration(
                            color: lightColor,
                            borderRadius: BorderRadius.circular(8),
                          ),
                          child: Text(
                            grade.gradeValue,
                            style: Theme.of(context)
                                .textTheme
                                .titleLarge
                                ?.copyWith(
                                  color: color,
                                  fontWeight: FontWeight.w700,
                                ),
                          ),
                        ),
                        Text(
                          fmtBonusText(grade.bonusPoints, l10n.ptsAbbr),
                          style: Theme.of(context)
                              .textTheme
                              .labelSmall
                              ?.copyWith(
                                color: color,
                                fontWeight: FontWeight.w600,
                              ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
              );
            },
          ),
        );
      },
    );
  }

  Widget _buildSavedResults(
      BuildContext context, AppLocalizations l10n, AsyncValue<List<TermResult>> termsAsync) {
    return termsAsync.when(
      loading: () => Padding(
        padding: EdgeInsets.all(16),
        child: Center(
            child: CircularProgressIndicator(color: context.brand.accent)),
      ),
      error: (_, __) => Padding(
        padding: const EdgeInsets.symmetric(horizontal: 4),
        child: Text(l10n.dashboardCouldNotLoadResults,
            style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant)),
      ),
      data: (terms) {
        if (terms.isEmpty) {
          return Padding(
            padding: const EdgeInsets.symmetric(horizontal: 4),
            child: Text(l10n.dashboardNoSavedResultsYet,
                style: TextStyle(color: Theme.of(context).colorScheme.onSurfaceVariant)),
          );
        }

        final recent = terms;

        return Column(
          children: recent.map((term) {
            final color = AppColors.tierColor(term.tier);
            final lightColor = AppColors.tierColorLight(term.tier);
            final avg = localizeDecimal(term.averagePrimary, Localizations.localeOf(context).languageCode);

            return Padding(
              padding: const EdgeInsets.only(bottom: 12),
              child: InkWell(
                onTap: () => context.push('/student/results/${term.id}'),
                borderRadius: BorderRadius.circular(16),
                child: Container(
                padding: const EdgeInsets.all(16),
                decoration: BoxDecoration(
                  color: Theme.of(context).colorScheme.surface,
                  borderRadius: BorderRadius.circular(16),
                  border: Border.all(color: Theme.of(context).colorScheme.outlineVariant),
                ),
                child: Row(
                  children: [
                    Container(
                      width: 48,
                      height: 48,
                      decoration: BoxDecoration(
                        color: lightColor,
                        borderRadius: BorderRadius.circular(12),
                      ),
                      child: Center(
                        child: Text(
                          avg,
                          style:
                              Theme.of(context).textTheme.titleMedium?.copyWith(
                                    color: color,
                                    fontWeight: FontWeight.w700,
                                  ),
                        ),
                      ),
                    ),
                    const SizedBox(width: 14),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            localizeTermLabel(l10n, term.termType, term.schoolYear, term.termName),
                            style:
                                Theme.of(context).textTheme.titleMedium?.copyWith(
                                      color: Theme.of(context).colorScheme.onSurface,
                                    ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            l10n.calculatorSubjectsLabel(term.subjects.length),
                            style:
                                Theme.of(context).textTheme.bodyMedium?.copyWith(
                                      color: Theme.of(context).colorScheme.onSurfaceVariant,
                                    ),
                          ),
                        ],
                      ),
                    ),
                    Container(
                      padding: const EdgeInsets.symmetric(
                          horizontal: 10, vertical: 5),
                      decoration: BoxDecoration(
                        color: lightColor,
                        borderRadius: BorderRadius.circular(20),
                      ),
                      child: Text(
                        '${term.totalBonusPoints % 1 == 0 ? term.totalBonusPoints.toInt() : term.totalBonusPoints.toStringAsFixed(1)} ${l10n.ptsAbbr}',
                        style:
                            Theme.of(context).textTheme.labelSmall?.copyWith(
                                  color: color,
                                  fontWeight: FontWeight.w600,
                                ),
                      ),
                    ),
                  ],
                ),
              ),
              ),
            );
          }).toList(),
        );
      },
    );
  }
}

enum _CardPeriod { week, month, allTime }

class _HeroCard extends StatefulWidget {
  final List<QuickGrade> grades;
  const _HeroCard({required this.grades});
  @override
  State<_HeroCard> createState() => _HeroCardState();
}

class _HeroCardState extends State<_HeroCard> {
  _CardPeriod _period = _CardPeriod.week;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final locale = Localizations.localeOf(context).languageCode;
    final grades = widget.grades;
    final now = DateTime.now();

    List<QuickGrade> filtered;
    String dateLabel;
    switch (_period) {
      case _CardPeriod.week:
        final ws = now.subtract(Duration(days: now.weekday - 1));
        final wStart = DateTime(ws.year, ws.month, ws.day);
        filtered = grades.where((g) => !g.gradedAt.isBefore(wStart)).toList();
        dateLabel = '${DateFormat.MMMd(Localizations.localeOf(context).languageCode).format(wStart)} – ${DateFormat.yMMMd(Localizations.localeOf(context).languageCode).format(wStart.add(const Duration(days: 6)))}';
      case _CardPeriod.month:
        filtered = grades.where((g) => g.gradedAt.year == now.year && g.gradedAt.month == now.month).toList();
        dateLabel = DateFormat('MMMM y', locale).format(now);
      case _CardPeriod.allTime:
        filtered = grades;
        dateLabel = '';
    }
    final pts = filtered.fold<double>(0.0, (s, g) => s + g.bonusPoints);

    return Container(
      decoration: BoxDecoration(
        gradient: AppColors.primaryGradient,
        borderRadius: BorderRadius.circular(20),
      ),
      padding: const EdgeInsets.all(24),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              // Tabs scroll instead of overflowing on narrow phones / long
              // translations (de overflowed 97px at 392dp in widget tests).
              Expanded(
                child: SingleChildScrollView(
                  scrollDirection: Axis.horizontal,
                  child: Row(
                    children: [
                      _tab(l10n.periodWeek, _CardPeriod.week),
                      const SizedBox(width: 8),
                      _tab(l10n.periodMonth, _CardPeriod.month),
                      const SizedBox(width: 8),
                      _tab(l10n.periodAllTime, _CardPeriod.allTime),
                    ],
                  ),
                ),
              ),
              const SizedBox(width: 8),
              Container(
                padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: AppColors.white.withValues(alpha: 0.2),
                  borderRadius: BorderRadius.circular(20),
                ),
                child: Text(
                  l10n.studentNotesCount(filtered.length),
                  style: Theme.of(context).textTheme.labelSmall?.copyWith(color: AppColors.white),
                ),
              ),
            ],
          ),
          const SizedBox(height: 16),
          Text(
            '${pts % 1 == 0 ? pts.toInt() : pts.toStringAsFixed(1)} ${l10n.ptsAbbr}',
            style: Theme.of(context).textTheme.displayLarge?.copyWith(
              color: AppColors.white,
              fontWeight: FontWeight.w700,
            ),
          ),
          if (dateLabel.isNotEmpty) ...[
            const SizedBox(height: 6),
            Text(
              dateLabel,
              style: Theme.of(context).textTheme.bodyMedium?.copyWith(
                color: AppColors.white.withValues(alpha: 0.75),
              ),
            ),
          ],
        ],
      ),
    );
  }

  Widget _tab(String label, _CardPeriod value) {
    final sel = _period == value;
    return GestureDetector(
      onTap: () => setState(() => _period = value),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
        decoration: BoxDecoration(
          color: sel ? AppColors.white.withValues(alpha: 0.25) : Colors.transparent,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: AppColors.white.withValues(alpha: 0.4)),
        ),
        child: Text(
          label,
          style: TextStyle(
            fontSize: 12,
            fontWeight: sel ? FontWeight.w700 : FontWeight.w400,
            color: AppColors.white,
          ),
        ),
      ),
    );
  }
}


class _GetStartedCard extends StatelessWidget {
  const _GetStartedCard({this.trial = false});

  /// Trial mode: linking a parent needs an account, so that button leads to sign-up.
  final bool trial;

  @override
  Widget build(BuildContext context) {
    final l10n = AppLocalizations.of(context)!;
    final scheme = Theme.of(context).colorScheme;
    final text = Theme.of(context).textTheme;
    return Container(
      key: const Key('get-started-card'),
      padding: const EdgeInsets.all(20),
      decoration: BoxDecoration(
        color: scheme.surface,
        borderRadius: BorderRadius.circular(20),
        border: Border.all(color: context.brand.accent, width: 1.5),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.stretch,
        children: [
          Text(l10n.getStartedTitle, style: text.titleLarge?.copyWith(color: scheme.onSurface)),
          const SizedBox(height: 4),
          Text(l10n.getStartedBody, style: text.bodyMedium?.copyWith(color: scheme.onSurfaceVariant)),
          const SizedBox(height: 16),
          FilledButton.icon(
            key: const Key('get-started-add-grade'),
            style: FilledButton.styleFrom(
              backgroundColor: AppColors.primary,
              foregroundColor: AppColors.white,
              minimumSize: const Size.fromHeight(48),
            ),
            onPressed: () => context.push('/student/notes/capture'),
            icon: const Icon(Icons.add_a_photo_rounded),
            label: Text(l10n.getStartedAddGrade),
          ),
          const SizedBox(height: 6),
          Text(l10n.getStartedAddGradeHint,
              textAlign: TextAlign.center,
              style: text.bodySmall?.copyWith(color: scheme.onSurfaceVariant)),
          const SizedBox(height: 14),
          OutlinedButton.icon(
            key: const Key('get-started-report-card'),
            style: OutlinedButton.styleFrom(minimumSize: const Size.fromHeight(48)),
            onPressed: () => context.go('/student/calculator'),
            icon: const Icon(Icons.calculate_rounded),
            label: Text(l10n.getStartedEnterReportCard),
          ),
          const SizedBox(height: 14),
          OutlinedButton.icon(
            key: const Key('get-started-connect-parent'),
            style: OutlinedButton.styleFrom(minimumSize: const Size.fromHeight(48)),
            onPressed: () =>
                trial ? context.go('/auth/register') : context.go('/student/settings'),
            icon: const Icon(Icons.family_restroom_rounded),
            label: Text(l10n.getStartedConnectParent),
          ),
          const SizedBox(height: 6),
          Text(trial ? l10n.trialConnectNeedsAccount : l10n.getStartedConnectParentHint,
              textAlign: TextAlign.center,
              style: text.bodySmall?.copyWith(color: scheme.onSurfaceVariant)),
        ],
      ),
    );
  }
}
