// ignore: unused_import
import 'package:intl/intl.dart' as intl;
import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for English (`en`).
class AppLocalizationsEn extends AppLocalizations {
  AppLocalizationsEn([String locale = 'en']) : super(locale);

  @override
  String get appName => 'Bonifatus';

  @override
  String get loginWelcomeBack => 'Welcome back';

  @override
  String get loginSignInSubtitle => 'Sign in to your account';

  @override
  String get loginEmailLabel => 'Email';

  @override
  String get loginEmailValidator => 'Enter a valid email';

  @override
  String get loginPasswordLabel => 'Password';

  @override
  String get loginPasswordValidator => 'Enter your password';

  @override
  String get loginForgotPassword => 'Forgot password?';

  @override
  String get loginSignInButton => 'Sign In';

  @override
  String get loginBiometricButton => 'Sign in with Biometrics';

  @override
  String get loginNoAccountPrompt => 'Don\'t have an account? ';

  @override
  String get loginSignUpLink => 'Sign up';

  @override
  String get registerStep1Title => 'What is your name?';

  @override
  String get registerStep1Subtitle => 'This is how you will appear to others.';

  @override
  String get registerFullNameLabel => 'Full name';

  @override
  String get registerContinueButton => 'Continue';

  @override
  String get registerStep2Title => 'I am a...';

  @override
  String get registerStep2Subtitle =>
      'Choose your role to get the right experience.';

  @override
  String get registerRoleStudentTitle => 'Student';

  @override
  String get registerRoleStudentSubtitle => 'Track my grades and earn rewards';

  @override
  String get registerRoleParentTitle => 'Parent';

  @override
  String get registerRoleParentSubtitle =>
      'Set rewards and monitor my child progress';

  @override
  String get registerStep3Title => 'Create your account';

  @override
  String get registerStep3Subtitle => 'Almost there!';

  @override
  String get registerEmailLabel => 'Email';

  @override
  String get registerPasswordLabel => 'Password';

  @override
  String get registerConfirmPasswordLabel => 'Confirm password';

  @override
  String get registerCreateAccountButton => 'Create Account';

  @override
  String get registerAlreadyHaveAccount => 'Already have an account? ';

  @override
  String get registerSignInLink => 'Sign in';

  @override
  String get registerPasswordsDoNotMatch => 'Passwords do not match';

  @override
  String get registerPasswordTooShort =>
      'Password must be at least 12 characters';

  @override
  String get registerFailed => 'Registration failed. Please try again.';

  @override
  String get forgotPasswordAppBarTitle => 'Reset Password';

  @override
  String get forgotPasswordStep1Title => 'Forgot your password?';

  @override
  String get forgotPasswordStep1Subtitle =>
      'Enter your email and we\'ll send you a reset code.';

  @override
  String get forgotPasswordEmailLabel => 'Email';

  @override
  String get forgotPasswordSendCodeButton => 'Send Reset Code';

  @override
  String get forgotPasswordStep2Title => 'Check your email';

  @override
  String forgotPasswordStep2Subtitle(String email) {
    return 'Enter the code we sent to $email.';
  }

  @override
  String get forgotPasswordResetCodeLabel => 'Reset code';

  @override
  String get forgotPasswordNewPasswordLabel => 'New password';

  @override
  String get forgotPasswordResetButton => 'Reset Password';

  @override
  String get forgotPasswordResendCode => 'Resend code';

  @override
  String get forgotPasswordUpdatedSnackbar =>
      'Password updated! Sign in with your new password.';

  @override
  String get verifyEmailAppBarTitle => 'Verify Email';

  @override
  String get verifyEmailTitle => 'Check your email';

  @override
  String verifyEmailSubtitle(String email) {
    return 'Enter the 6-digit code sent to\n$email';
  }

  @override
  String get verifyEmailButton => 'Verify';

  @override
  String get verifyEmailFailed => 'Verification failed. Please try again.';

  @override
  String get onboardingSkip => 'Skip';

  @override
  String get onboardingNext => 'Next';

  @override
  String get onboardingGetStarted => 'Get Started';

  @override
  String get onboardingNoAccountPrompt => 'Don\'t have an account? ';

  @override
  String get onboardingSignUpLink => 'Sign up';

  @override
  String get onboardingPage1Title => 'Turn grades into\nrewards';

  @override
  String get onboardingPage1Body =>
      'Students earn bonus points for every good grade. Parents set the rewards. Everyone wins.';

  @override
  String get onboardingPage2Title => 'Snap a grade,\nearn instantly';

  @override
  String get onboardingPage2Body =>
      'Photo any graded school work. The app reads the subject and grade automatically.';

  @override
  String get onboardingPage3Title => 'Track progress\ntogether';

  @override
  String get onboardingPage3Body =>
      'Parents and students see the same insights — grades, bonuses, and trends over time.';

  @override
  String get settingsTitle => 'Settings';

  @override
  String get settingsSectionPreferences => 'Preferences';

  @override
  String get settingsSectionAccount => 'Account';

  @override
  String get settingsSectionConnectedParents => 'Connected Parents';

  @override
  String get settingsSectionApp => 'App';

  @override
  String get settingsAppearanceLabel => 'Appearance';

  @override
  String get settingsThemeSystem => 'System';

  @override
  String get settingsThemeLight => 'Light';

  @override
  String get settingsThemeDark => 'Dark';

  @override
  String get settingsLanguageLabel => 'Language';

  @override
  String get settingsLanguageAuto => 'Auto';

  @override
  String get settingsLanguageAutoSystem => 'Auto (System)';

  @override
  String get settingsEditProfile => 'Edit Profile';

  @override
  String get settingsChangePassword => 'Change Password';

  @override
  String get settingsChangeEmail => 'Change Email';

  @override
  String get settingsBiometricLogin => 'Biometric Login';

  @override
  String get settingsBiometricVerifyFailed =>
      'Biometric verification failed. Please try again.';

  @override
  String get settingsDeleteAccount => 'Delete Account';

  @override
  String get settingsDeleteAccountDialogTitle => 'Delete Account';

  @override
  String get settingsDeleteAccountDialogContent =>
      'This will permanently delete your account and all data. This action cannot be undone.';

  @override
  String get settingsDeleteAccountConfirm => 'Delete Account';

  @override
  String get settingsCancel => 'Cancel';

  @override
  String get settingsAbout => 'About';

  @override
  String get settingsRateApp => 'Rate Bonifatus';

  @override
  String get settingsLogOut => 'Log Out';

  @override
  String get settingsNoParentsConnected => 'No parents connected';

  @override
  String get settingsScanQr => 'Scan QR';

  @override
  String get settingsAddAnotherParent => 'Add another parent';

  @override
  String get settingsScanParentQrTitle => 'Scan Parent QR Code';

  @override
  String get settingsScanQrInstructions =>
      'Point the camera at the QR code shown on the parent device';

  @override
  String settingsConnectedSince(String date) {
    return 'Connected $date';
  }

  @override
  String get settingsRemoveConnection => 'Remove connection';

  @override
  String get settingsRemoveConnectionTitle => 'Remove connection';

  @override
  String get settingsRemoveConnectionContent =>
      'Are you sure you want to remove this parent connection? This cannot be undone.';

  @override
  String get settingsRemoveConnectionSuccess => 'Connection removed';

  @override
  String get settingsRemoveConnectionFailed => 'Failed to remove connection';

  @override
  String get settingsParentConnected => 'Parent connected!';

  @override
  String get settingsEditProfileTitle => 'Edit Profile';

  @override
  String get settingsFullName => 'Full Name';

  @override
  String get settingsNameCannotBeEmpty => 'Name cannot be empty';

  @override
  String get settingsProfileUpdated => 'Profile updated';

  @override
  String get settingsChangePasswordTitle => 'Change Password';

  @override
  String get settingsCurrentPassword => 'Current Password';

  @override
  String get settingsEnterCurrentPassword => 'Enter your current password';

  @override
  String get settingsNewPassword => 'New Password';

  @override
  String get settingsConfirmPassword => 'Confirm Password';

  @override
  String get settingsEnterPassword => 'Enter a password';

  @override
  String get settingsMin12Chars => 'Minimum 12 characters';

  @override
  String get settingsPasswordsDoNotMatch => 'Passwords do not match';

  @override
  String get settingsPasswordChanged => 'Password changed';

  @override
  String get settingsChangeEmailTitle => 'Change Email';

  @override
  String get settingsNewEmailAddress => 'New Email Address';

  @override
  String get settingsEnterEmail => 'Enter an email';

  @override
  String get settingsEnterValidEmail => 'Enter a valid email';

  @override
  String get settingsSendVerificationCode => 'Send Verification Code';

  @override
  String get settingsSending => 'Sending…';

  @override
  String settingsCodeSentTo(String email) {
    return 'We sent a 6-digit code to $email.';
  }

  @override
  String get settingsVerificationCode => 'Verification Code';

  @override
  String get settingsEnter6DigitCode => 'Enter the 6-digit code';

  @override
  String get settingsEmailUpdated => 'Email updated';

  @override
  String get settingsInvalidCode =>
      'Invalid or expired code. Please try again.';

  @override
  String get settingsSave => 'Save';

  @override
  String settingsDeleteAccountFailed(String error) {
    return 'Failed to delete account: $error';
  }

  @override
  String get settingsAboutLegalese => 'Grade rewards tracker for students';

  @override
  String get settingsAboutAppName => 'Bonifatus';

  @override
  String get settingsGradingConfig => 'Grading Config';

  @override
  String get settingsGradingConfigSubtitle => 'Grade tier multipliers';

  @override
  String get settingsGradeTierMultipliers => 'Grade Tier Multipliers';

  @override
  String settingsEditMultiplier(String label) {
    return 'Edit Multiplier: $label';
  }

  @override
  String get settingsTierBestLabel => 'Best (Grade 1–2)';

  @override
  String get settingsTierSecondLabel => 'Second (Grade 3)';

  @override
  String get settingsTierThirdLabel => 'Third (Grade 4)';

  @override
  String get settingsTierBelowLabel => 'Below Average (Grade 5–6)';

  @override
  String get settingsFailedToLoadChildren => 'Failed to load children';

  @override
  String get settingsNoChildrenConnected => 'No children connected';

  @override
  String dashboardHiName(String name) {
    return 'Hi $name 👋';
  }

  @override
  String get dashboardSubtitle => 'Track your grades, earn rewards';

  @override
  String get dashboardThisWeek => 'This Week';

  @override
  String get dashboardRecentNotes => 'Recent Notes';

  @override
  String get dashboardSavedResults => 'Saved Results';

  @override
  String get dashboardQuickCalculate => 'Quick Calculate';

  @override
  String get dashboardCouldNotLoadNotes => 'Could not load notes';

  @override
  String get dashboardNoNotesYet => 'No notes yet';

  @override
  String get dashboardCouldNotLoadResults => 'Could not load results';

  @override
  String get dashboardNoSavedResultsYet => 'No saved results yet';

  @override
  String get calculatorTitle => 'Grade Calculator';

  @override
  String get calculatorGradingSystem => 'Grading System';

  @override
  String get calculatorClass => 'Class';

  @override
  String get calculatorTerm => 'Term';

  @override
  String get calculatorSchoolYear => 'School Year';

  @override
  String get calculatorLabelOptional => 'Label (optional)';

  @override
  String get calculatorGradePlanner => 'Grade Planner';

  @override
  String get calculatorGradePlannerHint =>
      'Set your class and term above, then tap \"Add Subject\" to enter grades and see your bonus.';

  @override
  String get calculatorAddSubject => 'Add Subject';

  @override
  String get calculatorSearchSubjects => 'Search subjects…';

  @override
  String get calculatorGradeLabel => 'Grade';

  @override
  String get calculatorWeightLabel => 'Weight';

  @override
  String get calculatorWeightTooltip =>
      'Higher weight = more bonus. Use 2× for harder exams.';

  @override
  String get calculatorSelectSubjectValidator => 'Please select a subject';

  @override
  String get calculatorSelectGradeValidator => 'Please select a grade';

  @override
  String get calculatorCoreSubjects => 'Core Subjects';

  @override
  String get calculatorOther => 'Other';

  @override
  String get calculatorTotalBonus => 'Total Bonus';

  @override
  String get calculatorSaveResult => 'Save Result';

  @override
  String get calculatorResultSaved => 'Result saved!';

  @override
  String get calculatorSaveChanges => 'Save Changes';

  @override
  String get calculatorTierExcellent => 'Excellent';

  @override
  String get calculatorTierGood => 'Good';

  @override
  String get calculatorTierSatisfactory => 'Satisfactory';

  @override
  String get calculatorTierBelow => 'Below threshold';

  @override
  String get calculatorSettingsTooltip => 'Settings';

  @override
  String get notesTitle => 'Notes';

  @override
  String get notesNoNotesYet => 'No notes yet';

  @override
  String get notesTapToCaptureFirst => 'Tap + to capture your first grade';

  @override
  String get notesFailedToLoad => 'Failed to load notes';

  @override
  String get genericRetry => 'Retry';

  @override
  String get notesRetry => 'Retry';

  @override
  String get notesViewCycleSummary => 'View Cycle Summary';

  @override
  String get notesDeleteGradeTitle => 'Delete Grade';

  @override
  String get notesDeleteGradeConfirm =>
      'Are you sure you want to delete this grade?';

  @override
  String get notesDelete => 'Delete';

  @override
  String get notesCancel => 'Cancel';

  @override
  String get notesThisWeek => 'This Week';

  @override
  String get notesLastWeek => 'Last Week';

  @override
  String get noteDetailTitle => 'Note Detail';

  @override
  String get noteDetailCouldNotLoad => 'Could not load note';

  @override
  String get noteDetailNotFound => 'Grade not found';

  @override
  String get noteDetailDateCaptured => 'Date Captured';

  @override
  String get noteDetailQualityTier => 'Quality Tier';

  @override
  String get noteDetailSettlement => 'Settlement';

  @override
  String get noteDetailSettled => 'Settled';

  @override
  String get noteDetailPending => 'Pending';

  @override
  String get noteDetailTier1 => 'Tier 1 — Excellent';

  @override
  String get noteDetailTier2 => 'Tier 2 — Good';

  @override
  String get noteDetailTier3 => 'Tier 3 — Satisfactory';

  @override
  String get noteDetailTierBelow => 'Below Threshold';

  @override
  String get noteDetailDeleteTitle => 'Delete Note';

  @override
  String get noteDetailDeleteConfirm =>
      'Are you sure you want to delete this note? This action cannot be undone.';

  @override
  String get noteDetailDelete => 'Delete';

  @override
  String get noteDetailCancel => 'Cancel';

  @override
  String get captureTitle => 'Capture Grade';

  @override
  String get capturePositionGrade =>
      'Position the grade so it is clearly visible';

  @override
  String get captureChooseFromGallery => 'Choose from Gallery';

  @override
  String get captureTakePhoto => 'Take Photo';

  @override
  String get captureLoadingEntry => 'Loading grade entry...';

  @override
  String get captureEnterGrade => 'Enter Grade';

  @override
  String get captureSelectSubjectGrade => 'Select the subject and grade value';

  @override
  String get captureSubjectLabel => 'Subject';

  @override
  String get captureGradeLabel => 'Grade';

  @override
  String get captureNoSubjectsLoaded => 'No subjects loaded';

  @override
  String get captureSelectSubjectAndGrade =>
      'Please select a subject and grade';

  @override
  String get captureSaveGrade => 'Save Grade';

  @override
  String get captureCancel => 'Cancel';

  @override
  String get cycleSummaryTitle => 'Cycle Summary';

  @override
  String get cycleSummaryCouldNotLoad => 'Could not load grades';

  @override
  String get cycleSummaryWeekly => 'Weekly';

  @override
  String get cycleSummaryNotesInCycle => 'Notes in this Cycle';

  @override
  String get cycleSummaryNoGrades => 'No grades in this period';

  @override
  String get cycleSummaryPositive => 'Positive';

  @override
  String get cycleSummaryNet => 'Net';

  @override
  String get resultsTitle => 'Saved Results';

  @override
  String get resultsFailedToLoad => 'Failed to load results';

  @override
  String get resultsRetry => 'Retry';

  @override
  String get resultsNoResults => 'No saved results yet';

  @override
  String get resultsUseCalculator =>
      'Use the calculator to save your first term result.';

  @override
  String get resultsOpenCalculator => 'Open Calculator';

  @override
  String get termDetailTitle => 'Term Result';

  @override
  String get termDetailCouldNotLoad => 'Could not load term';

  @override
  String get termDetailNotFound => 'Term not found';

  @override
  String get termDetailAverage => 'Average';

  @override
  String get termDetailBonus => 'Bonus';

  @override
  String get termDetailSubjects => 'Subjects';

  @override
  String get termDetailSubjectBreakdown => 'Subject Breakdown';

  @override
  String get insightsTitle => 'Insights';

  @override
  String get insightsFailedToLoad => 'Failed to load insights';

  @override
  String get insightsRetry => 'Retry';

  @override
  String get insightsNoGradesYet => 'No grades yet';

  @override
  String get insightsAddGradesHint =>
      'Add grades in the Notes tab to see insights.';

  @override
  String get insightsBonusPointsLastMonths => 'Bonus Points — Last 6 Months';

  @override
  String get insightsNoBonusPoints => 'No bonus points in the last 6 months';

  @override
  String get insightsGradeDistribution => 'Grade Distribution';

  @override
  String get insightsThisWeek => 'This Week';

  @override
  String get insightsAllTime => 'All Time';

  @override
  String get insightsGrades => 'Grades';

  @override
  String get insightsEarned => 'Earned';

  @override
  String get insightsUnsettled => 'Unsettled';

  @override
  String get insightsTotalPts => 'Total Pts';

  @override
  String get insightsPending => 'Pending';

  @override
  String get periodWeek => 'Week';

  @override
  String get periodMonth => 'Month';

  @override
  String get periodAllTime => 'All time';

  @override
  String get insightsTierBest => 'Best (1–1.4)';

  @override
  String get insightsTierGood => 'Good (1.5–2.4)';

  @override
  String get insightsTierOk => 'OK (2.5–3.4)';

  @override
  String get insightsTierBelow => 'Below (3.5+)';

  @override
  String parentDashboardHiName(String name) {
    return 'Hi $name';
  }

  @override
  String get parentDashboardOverview => 'Overview of your children';

  @override
  String get parentDashboardSummary => 'Summary';

  @override
  String get parentDashboardChildren => 'Children';

  @override
  String get parentDashboardPending => 'Pending';

  @override
  String get parentDashboardGrades => 'Grades';

  @override
  String get parentDashboardChildrenOverview => 'Children Overview';

  @override
  String get parentDashboardRecentGrade => 'Recent grade';

  @override
  String get parentDashboardCouldNotLoadChildren =>
      'Could not load children data';

  @override
  String get childrenTitle => 'Children';

  @override
  String get childrenNoChildrenConnected => 'No children connected';

  @override
  String get childrenShareQrHint =>
      'Share an invite QR code to connect with a student';

  @override
  String get childrenShowInviteQr => 'Show Invite QR';

  @override
  String get childrenInviteStudent => 'Invite a Student';

  @override
  String get childrenFailedToCreateInvite => 'Failed to create invite';

  @override
  String get childrenRetry => 'Retry';

  @override
  String get childrenClose => 'Close';

  @override
  String get childrenFailedToLoad => 'Failed to load children';

  @override
  String get childDetailTitle => 'Child Detail';

  @override
  String get childDetailCouldNotLoad => 'Could not load data';

  @override
  String get childDetailNotFound => 'Child not found';

  @override
  String get childDetailTermResults => 'Term Results';

  @override
  String get childDetailNoTermResults => 'No term results saved yet.';

  @override
  String get childDetailCouldNotLoadTermResults =>
      'Could not load term results';

  @override
  String get childDetailQuickGrades => 'Test Reports';

  @override
  String get childDetailNoQuickGrades => 'No test reports yet';

  @override
  String get childDetailGrades => 'Grades';

  @override
  String get childDetailTotalPts => 'Total Pts';

  @override
  String get childDetailPending => 'Pending';

  @override
  String get childDetailSettled => 'Settled';

  @override
  String get childDetailBonus => 'Bonus';

  @override
  String get childDetailStatus => 'Status';

  @override
  String get rewardsTitle => 'Rewards';

  @override
  String get rewardsTabQuickGrades => 'Quick Grades';

  @override
  String get rewardsTabGrades => 'Grades';

  @override
  String get rewardsTabSummary => 'Summary';

  @override
  String get rewardsTabHistory => 'History';

  @override
  String get rewardsHistoryEmpty => 'No settlements yet';

  @override
  String get rewardsBadgeTerm => 'Term';

  @override
  String get rewardsNoChildrenConnected => 'No children connected';

  @override
  String get rewardsFailedToLoadData => 'Failed to load rewards data';

  @override
  String get rewardsRetry => 'Retry';

  @override
  String get rewardsNoPendingGrades => 'No pending grades';

  @override
  String get rewardsSettle => 'Settle';

  @override
  String rewardsSettleBonusFor(String childName) {
    return 'Settle Bonus for $childName';
  }

  @override
  String get rewardsAmountToTransfer => 'Amount to transfer';

  @override
  String get rewardsCancel => 'Cancel';

  @override
  String get rewardsConfirmSettle => 'Confirm Settle';

  @override
  String get rewardsSettled => 'Settled!';

  @override
  String get rewardsSectionTermGrades => 'Term Grades';

  @override
  String rewardsSectionNotesWeek(String weekRange) {
    return 'Notes — $weekRange';
  }

  @override
  String rewardsGroupSettleBonusFor(String label, String childName) {
    return 'Settle $label for $childName';
  }

  @override
  String get childrenSearchPlaceholder => 'Search children...';

  @override
  String get insightsFilterAll => 'All';

  @override
  String get parentInsightsTitle => 'Insights';

  @override
  String get parentInsightsFailedToLoad => 'Failed to load insights';

  @override
  String get parentInsightsRetry => 'Retry';

  @override
  String get parentInsightsNoInsights => 'No insights yet';

  @override
  String get parentInsightsNoInsightsHint =>
      'Connect children to see their grade insights';

  @override
  String get parentInsightsAllChildrenSummary => 'All Children — Summary';

  @override
  String get parentInsightsTotalEarned => 'Total Earned';

  @override
  String get parentInsightsPending => 'Pending';

  @override
  String get parentInsightsChildren => 'Children';

  @override
  String get insightsReadyToSettle => 'Ready to Settle';

  @override
  String get insightsRecentActivity => 'Recent Activity';

  @override
  String get insightsPendingPts => 'Pending pts';

  @override
  String get insightsUnsettledGrades => 'Unsettled';

  @override
  String get insightsToday => 'Today';

  @override
  String get insightsYesterday => 'Yesterday';

  @override
  String insightsDaysAgo(int days) {
    String _temp0 = intl.Intl.pluralLogic(
      days,
      locale: localeName,
      other: '$days days ago',
      one: '1 day ago',
    );
    return '$_temp0';
  }

  @override
  String get insightsNote => 'note';

  @override
  String get insightsNotes => 'notes';

  @override
  String rewardsSettleAmount(num pts) {
    return 'Settle · $pts pts';
  }

  @override
  String get navHome => 'Home';

  @override
  String get navCalculator => 'Calculator';

  @override
  String parentDashboardChildSubtitle(int count, num pts) {
    return '$count grades · $pts pts pending';
  }

  @override
  String get homeActionCenterSubtitle => 'Here\'s what needs your attention';

  @override
  String homeUnsettledBannerTitle(num pts) {
    return '$pts pts ready to settle';
  }

  @override
  String homeUnsettledBannerSub(int count) {
    return '$count unsettled items';
  }

  @override
  String get homeGoToInsights => 'Go to Insights';

  @override
  String get homeTopPendingSection => 'Top pending';

  @override
  String get homeActiveTodaySection => 'Active today';

  @override
  String get homeActiveTodayEmpty => 'No activity in the last 24 hours';

  @override
  String get homeAllSettledUp => 'All caught up!';

  @override
  String get termDetailDeleteTitle => 'Delete Result';

  @override
  String get termDetailDeleteConfirm =>
      'Are you sure you want to delete this result? This action cannot be undone.';

  @override
  String get termDetailDelete => 'Delete';

  @override
  String get termDetailEditLabel => 'Edit Label';

  @override
  String get termDetailEditGrade => 'Edit Grade';

  @override
  String get termSettledBadge => 'Settled';

  @override
  String get termOpenBadge => 'Open';

  @override
  String get calculatorLabelHint => 'e.g. Final exam';

  @override
  String studentNotesCount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count notes',
      one: '$count note',
    );
    return '$_temp0';
  }

  @override
  String calculatorNoSubjectsMatch(String query) {
    return 'No subjects match \"$query\"';
  }

  @override
  String get calculatorRemoveSubject => 'Remove';

  @override
  String calculatorFailedToSave(String error) {
    return 'Failed to save: $error';
  }

  @override
  String calculatorSubjectsLabel(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count subjects',
      one: '$count subject',
    );
    return '$_temp0';
  }

  @override
  String calculatorGradeHint(String example) {
    return 'e.g. $example';
  }

  @override
  String childrenGradesCount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count grades',
      one: '$count grade',
    );
    return '$_temp0';
  }

  @override
  String childrenUnsettledCount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count unsettled',
      one: '1 unsettled',
      zero: 'all settled',
    );
    return '$_temp0';
  }

  @override
  String get childrenView => 'View';

  @override
  String childrenPtsPending(num pts) {
    return '$pts pts pending';
  }

  @override
  String rewardsSummarySubtitle(int count, num pts) {
    return '$count grades · $pts pts total';
  }

  @override
  String get subjectFallback => 'Subject';

  @override
  String genericFailedError(String error) {
    return 'Error: $error';
  }

  @override
  String get errorLoadingConfig => 'Could not load configuration';

  @override
  String forgotPasswordCooldownMessage(int seconds) {
    return 'Please wait $seconds seconds before requesting another code.';
  }

  @override
  String notesNetPointsLabel(String pts) {
    return 'Net: $pts pts';
  }

  @override
  String childrenInviteCode(String code) {
    return 'Code: $code';
  }

  @override
  String get ptsAbbr => 'pts';

  @override
  String get bonusPtsLabel => 'bonus pts';

  @override
  String get totalGradesLabel => 'total grades';

  @override
  String get classLabel => 'Class';

  @override
  String get genericRequestFailed => 'Request failed';

  @override
  String get parentFallback => 'Parent';

  @override
  String get calculatorSchoolYearHint => '2024/25';

  @override
  String get registerDateOfBirthLabel => 'Date of Birth';

  @override
  String get registerDateOfBirthHint => 'Select date of birth';

  @override
  String get registerDateOfBirthRequired => 'Please select your date of birth';

  @override
  String get captureClassLevelLabel => 'Class Level';

  @override
  String get captureAnalyzingImage => 'Analyzing image…';

  @override
  String get captureDetectedHint => 'Grade detected — review and confirm';

  @override
  String get captureReviewGrades => 'Review Detected Grades';

  @override
  String captureNGradesDetected(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count grades detected',
      one: '1 grade detected',
      zero: 'No grades detected',
    );
    return '$_temp0';
  }

  @override
  String get captureAddEntry => 'Add entry';

  @override
  String captureSaveAll(int count) {
    return 'Save $count';
  }

  @override
  String get captureSelectSubject => 'Tap to select';

  @override
  String get termTypeSemester1 => 'Semester 1';

  @override
  String get termTypeSemester2 => 'Semester 2';

  @override
  String get termTypeTrimester1 => 'Trimester 1';

  @override
  String get termTypeTrimester2 => 'Trimester 2';

  @override
  String get termTypeTrimester3 => 'Trimester 3';

  @override
  String get termTypeAnnual => 'Annual';

  @override
  String get nameUnknown => 'Unknown';

  @override
  String get gradingSystemGermanDefault => 'German 1–6';

  @override
  String get loginContinueWithGoogle => 'Continue with Google';

  @override
  String get loginContinueWithApple => 'Continue with Apple';

  @override
  String get googleProfileTitle => 'Complete Your Profile';

  @override
  String get googleProfileSubtitle => 'Just a few more details to get started.';

  @override
  String get googleProfileRoleRequired => 'Please select your role';

  @override
  String get registerPasswordHelper => 'Minimum 12 characters';

  @override
  String get aboutDescription =>
      'Bonifatus turns school grades into family rewards. Students earn bonus points for every good grade, parents set the rewards.';

  @override
  String get aboutPrivacyPolicy => 'Privacy Policy';

  @override
  String get aboutTermsOfService => 'Terms of Service';

  @override
  String get settingsSectionConnectedChildren => 'Connected Children';

  @override
  String get settingsChildBirthday => 'Birthday';

  @override
  String get settingsChildSchool => 'School';

  @override
  String get settingsChildNotSpecified => 'Not specified';

  @override
  String settingsChildStats(int grades, num pts, num pending) {
    return '$grades grades · $pts pts total · $pending pending';
  }

  @override
  String get settleTitle => 'Settle';

  @override
  String get settleTabPending => 'Pending';

  @override
  String get settleTabHistory => 'History';

  @override
  String get settleNoPackages => 'No packages to settle';

  @override
  String get settleLoadError => 'Failed to load settlement packages';

  @override
  String get settleRetry => 'Retry';

  @override
  String get settleFilterAll => 'All';

  @override
  String get settleFilterReportCards => 'Report Cards';

  @override
  String get settleFilterPeriods => 'Grade Periods';

  @override
  String get settleReportCardBadge => 'Report Card';

  @override
  String get settleGradePeriodBadge => 'Grade Period';

  @override
  String get settleOngoingBadge => 'Ongoing';

  @override
  String settlePackageItems(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count items',
      one: '1 item',
    );
    return '$_temp0';
  }

  @override
  String get settlePackageButton => 'Settle Package';

  @override
  String get settleConfirmTitle => 'Confirm Settlement';

  @override
  String settleConfirmBody(num pts, String childName) {
    return 'Transfer $pts pts to $childName';
  }

  @override
  String get settleConfirmButton => 'Confirm';

  @override
  String get settleSuccess => 'Package settled!';

  @override
  String get settlePeriodLabel => 'Grade Period Grouping';

  @override
  String get settlePeriodWeekly => 'Weekly';

  @override
  String get settlePeriodMonthly => 'Monthly';

  @override
  String get settlePeriodQuarterly => 'Quarterly';

  @override
  String settleSchoolYear(String year) {
    return 'School year $year';
  }

  @override
  String settleClassLevel(int level) {
    return 'Class $level';
  }

  @override
  String get termDetailEditFull => 'Edit Report';

  @override
  String get insightsGradeTrend => 'Grade Trend';

  @override
  String get insightsGradeTrendSubtitle => 'Term averages over time';

  @override
  String get insightsNoTermResults => 'No calculator results yet';

  @override
  String get insightsSubjectRankings => 'Subject Rankings';

  @override
  String get insightsBestSubject => 'Best Subject';

  @override
  String get insightsWorstSubject => 'Needs Most Work';

  @override
  String get insightsStreak => 'Active Streak';

  @override
  String insightsStreakWeeks(int count) {
    return '${count}w';
  }

  @override
  String get insightsBestGrade => 'Best Grade';

  @override
  String get insightsWorstGrade => 'Lowest Grade';

  @override
  String get insightsNoStreak => 'Start your streak!';

  @override
  String homeChildPts(num pts) {
    return '$pts pts';
  }

  @override
  String homeChildGrades(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count grades',
      one: '1 grade',
    );
    return '$_temp0';
  }

  @override
  String get settingsSectionSchool => 'School Information';

  @override
  String get settingsSchoolInfo => 'School & Grading System';

  @override
  String get settingsSchoolInfoDesc =>
      'Configure your school details for accurate bonus calculations';

  @override
  String get profileSchoolTown => 'School Town / City';

  @override
  String get profileSchoolTownPlaceholder => 'e.g. Munich';

  @override
  String get profileSchoolName => 'School Name';

  @override
  String get profileSchoolNamePlaceholder => 'e.g. Maximilians-Gymnasium';

  @override
  String get profileSemesterSystem => 'Semester System';

  @override
  String get profileSemesterCount2 => '2 semesters per year';

  @override
  String get profileSemesterCount3 => '3 trimesters per year';

  @override
  String get profileSemesterCount4 => '4 quarters per year';

  @override
  String get profileProgramLength => 'School Program Length';

  @override
  String get profileProgramLengthYears => 'years';

  @override
  String get profileProgramLengthDefault => 'standard';

  @override
  String get profileProgramLengthHint =>
      'Used to fairly calculate bonus points across different school programs (e.g. G8 vs G9)';

  @override
  String get profileSaved => 'Profile saved';

  @override
  String get insightsPeriodMonth => '1 Month';

  @override
  String get insightsPeriod3Months => '3 Months';

  @override
  String get insightsPeriodYear => '1 Year';

  @override
  String get insightsPeriodAll => 'All Time';

  @override
  String get filterAll => 'All';

  @override
  String get filterNotes => 'Notes';

  @override
  String get filterTestReports => 'Test Reports';

  @override
  String get filterSettled => 'Settled';

  @override
  String get filterUnsettled => 'Unsettled';

  @override
  String get filterGradeType => 'Grade type';

  @override
  String get filterStatusLabel => 'Status';

  @override
  String get profileCompleteBanner => 'Set up your profile';

  @override
  String get profileCompleteBannerBody =>
      'Add your school and grading system for better tracking and pre-filled reports.';

  @override
  String get profileCompleteAction => 'Go to Settings';

  @override
  String get settingsGradingSystem => 'Grading System';

  @override
  String get settingsGradingSystemHint =>
      'Sets the default for your grade calculator and reports.';

  @override
  String get registerTermsHint =>
      'By creating an account you agree to our Terms of Service.';

  @override
  String profileSetupCount(int completed, int total) {
    return '$completed of $total complete';
  }

  @override
  String get profileSetupItemName => 'Your name';

  @override
  String get profileSetupItemBirthday => 'Birthday';

  @override
  String get profileSetupItemSchool => 'School';

  @override
  String get profileSetupItemGrading => 'Grading system';

  @override
  String get parentNamePromptTitle => 'Add your name';

  @override
  String get parentNamePromptBody => 'So your children can find you';

  @override
  String get settingsValueNotSet => 'Not set';

  @override
  String get settingsBirthdayLabel => 'Birthday';

  @override
  String get settingsSendFeedback => 'Send feedback';

  @override
  String get feedbackTitle => 'Rate Bonifatus';

  @override
  String get feedbackSubtitle =>
      'How do you like Bonifatus? Your rating goes straight to our team.';

  @override
  String get feedbackCommentHint => 'What could we do better? (optional)';

  @override
  String get feedbackSend => 'Send';

  @override
  String get feedbackThanks => 'Thank you for your feedback!';

  @override
  String get feedbackError =>
      'Your feedback could not be sent. Please try again.';

  @override
  String get feedbackSelectRating => 'Please choose a rating first.';

  @override
  String feedbackStarLabel(int count) {
    return '$count of 5 stars';
  }

  @override
  String get parentalGateTitle => 'For parents';

  @override
  String parentalGateQuestion(int a, int b) {
    return 'Please solve this to continue: $a × $b = ?';
  }

  @override
  String get parentalGateAnswerHint => 'Answer';

  @override
  String get parentalGateWrong => 'That is not right. Please ask a parent.';

  @override
  String get parentalGateContinue => 'Continue';

  @override
  String get scanRatingQuestion => 'How well were the grades recognised?';

  @override
  String get scanRatingThanks => 'Thanks for rating!';

  @override
  String get loginInvalidCredentials => 'Email or password is incorrect.';

  @override
  String get loginTooManyAttempts =>
      'Too many sign-in attempts. Please wait 15 minutes and try again.';

  @override
  String get loginEmailNotVerified =>
      'Please confirm your email address first, using the code we emailed you.';

  @override
  String get loginNetworkError =>
      'Couldn\'t reach Bonifatus. Check your internet connection and try again.';

  @override
  String get loginServerError =>
      'Something went wrong on our side. Please try again in a moment.';

  @override
  String get verifyEmailInvalidCode =>
      'Invalid or expired code. Check the code and try again.';

  @override
  String get getStartedTitle => 'Let\'s earn your first reward 🎯';

  @override
  String get getStartedBody =>
      'Two steps and Bonifatus starts counting your grades:';

  @override
  String get getStartedAddGrade => 'Add your first grade';

  @override
  String get getStartedAddGradeHint =>
      'Snap a test or enter a grade — takes 10 seconds.';

  @override
  String get getStartedConnectParent => 'Connect a parent';

  @override
  String get getStartedConnectParentHint =>
      'Your parent installs Bonifatus and shows you a QR code — scan it in Settings.';

  @override
  String get verifyEmailSendNewCode => 'Send a new code';

  @override
  String get verifyEmailCodeSent =>
      'A new code is on its way. Check your inbox and spam folder.';

  @override
  String get loginOrWithEmail => 'or with email';

  @override
  String get loginGoogleFailed =>
      'Google sign-in didn\'t work. Please try again.';

  @override
  String get loginAppleFailed =>
      'Apple sign-in didn\'t work. Please try again.';

  @override
  String get loginHelpUseGoogle =>
      'Signed up with Google? Use the Google button above.';

  @override
  String get loginHelpUseGoogleOrApple =>
      'Signed up with Google or Apple? Use that button above.';

  @override
  String get loginHelpCreateAccount => 'No account yet? Create one';

  @override
  String get loginHelpResetPassword => 'Forgot your password? Reset it';

  @override
  String get inviteCardTitle => 'Connect your child';

  @override
  String get inviteCardBody =>
      'Your child enters grades in their own app and you see them here. Send an invite – it takes a minute.';

  @override
  String get inviteCardButton => 'Invite my child';

  @override
  String get inviteDialogHint =>
      'Let your child scan this code in their app, or send the link.';

  @override
  String get inviteShareButton => 'Send invite';

  @override
  String get inviteCopyLink => 'Copy link';

  @override
  String get inviteLinkCopied => 'Link copied';

  @override
  String get inviteShareSubject => 'Bonifatus invite';

  @override
  String inviteShareMessage(String url, String code) {
    return 'Join me on Bonifatus! Open $url or enter the code $code in the Bonifatus app. The code works once and is valid for 7 days.';
  }

  @override
  String inviteValidUntil(String date) {
    return 'Works once · valid until $date';
  }

  @override
  String get inviteRevoke => 'Revoke code';

  @override
  String get inviteRevoked =>
      'Code revoked. The old code and link no longer work.';

  @override
  String get inviteRevokeFailed =>
      'The code could not be revoked. Please try again.';

  @override
  String get inviteNewCode => 'Create new code';

  @override
  String get settingsEnterInviteCode => 'Enter code';

  @override
  String get settingsEnterInviteCodeTitle => 'Enter your parent’s code';

  @override
  String get settingsEnterInviteCodeHint =>
      'Type the code from your parent’s invite, for example ABCDE-12345.';

  @override
  String get settingsInviteCodeLabel => 'Invite code';

  @override
  String get settingsInviteCodeIncomplete =>
      'The code has 10 letters and numbers.';

  @override
  String get settingsConnectButton => 'Connect';

  @override
  String get redeemErrorInvalid =>
      'This code doesn’t exist. Check it and try again.';

  @override
  String get redeemErrorUsed =>
      'This code was already used. Ask your parent for a new one.';

  @override
  String get redeemErrorRevoked =>
      'Your parent cancelled this code. Ask for a new one.';

  @override
  String get redeemErrorExpired =>
      'This code has expired. Ask your parent for a new one.';

  @override
  String redeemErrorRateLimited(int minutes) {
    return 'Too many wrong codes. Please try again in $minutes min.';
  }

  @override
  String get redeemErrorBusy => 'Please try again in a moment.';

  @override
  String get redeemErrorGeneric =>
      'Couldn’t connect. Check your internet connection and try again.';

  @override
  String get settingsDeleteAccountEmailLabel => 'Your e-mail address';

  @override
  String get settingsDeleteAccountEmailHint =>
      'You sign in with Google or Apple. Type your e-mail address to confirm.';

  @override
  String get settingsDeleteAccountWrongPassword => 'Incorrect password.';

  @override
  String get settingsDeleteAccountEmailMismatch =>
      'The e-mail address does not match this account.';

  @override
  String get settingsDeleteAccountError =>
      'Your account could not be deleted. Please try again.';

  @override
  String get trialHomeTitle => 'Welcome to Bonifatus';

  @override
  String get trialCardTitle => 'Trying it out without an account';

  @override
  String get trialCardBody =>
      'Your grades are saved on this phone only. With a free account they are backed up and you can connect your family.';

  @override
  String get trialCreateAccount => 'Create free account';

  @override
  String get trialSignIn => 'I already have an account';

  @override
  String get trialContinueWithout => 'Continue without an account';

  @override
  String get trialSavedOnDevice =>
      'Saved on this phone. Create an account to keep it safe and share it with your family.';

  @override
  String get trialConnectNeedsAccount =>
      'Connecting with your parents needs a free account – with Google it takes a few seconds.';

  @override
  String get getStartedEnterReportCard => 'Enter report card';

  @override
  String trialMovedToAccount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count entries from this phone were added to your account.',
      one: '1 entry from this phone was added to your account.',
    );
    return '$_temp0';
  }
}
