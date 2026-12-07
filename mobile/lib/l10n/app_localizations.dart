import 'dart:async';

import 'package:flutter/foundation.dart';
import 'package:flutter/widgets.dart';
import 'package:flutter_localizations/flutter_localizations.dart';
import 'package:intl/intl.dart' as intl;

import 'app_localizations_de.dart';
import 'app_localizations_en.dart';
import 'app_localizations_es.dart';
import 'app_localizations_fr.dart';
import 'app_localizations_it.dart';
import 'app_localizations_ru.dart';

// ignore_for_file: type=lint

/// Callers can lookup localized strings with an instance of AppLocalizations
/// returned by `AppLocalizations.of(context)`.
///
/// Applications need to include `AppLocalizations.delegate()` in their app's
/// `localizationDelegates` list, and the locales they support in the app's
/// `supportedLocales` list. For example:
///
/// ```dart
/// import 'l10n/app_localizations.dart';
///
/// return MaterialApp(
///   localizationsDelegates: AppLocalizations.localizationsDelegates,
///   supportedLocales: AppLocalizations.supportedLocales,
///   home: MyApplicationHome(),
/// );
/// ```
///
/// ## Update pubspec.yaml
///
/// Please make sure to update your pubspec.yaml to include the following
/// packages:
///
/// ```yaml
/// dependencies:
///   # Internationalization support.
///   flutter_localizations:
///     sdk: flutter
///   intl: any # Use the pinned version from flutter_localizations
///
///   # Rest of dependencies
/// ```
///
/// ## iOS Applications
///
/// iOS applications define key application metadata, including supported
/// locales, in an Info.plist file that is built into the application bundle.
/// To configure the locales supported by your app, you’ll need to edit this
/// file.
///
/// First, open your project’s ios/Runner.xcworkspace Xcode workspace file.
/// Then, in the Project Navigator, open the Info.plist file under the Runner
/// project’s Runner folder.
///
/// Next, select the Information Property List item, select Add Item from the
/// Editor menu, then select Localizations from the pop-up menu.
///
/// Select and expand the newly-created Localizations item then, for each
/// locale your application supports, add a new item and select the locale
/// you wish to add from the pop-up menu in the Value field. This list should
/// be consistent with the languages listed in the AppLocalizations.supportedLocales
/// property.
abstract class AppLocalizations {
  AppLocalizations(String locale)
    : localeName = intl.Intl.canonicalizedLocale(locale.toString());

  final String localeName;

  static AppLocalizations? of(BuildContext context) {
    return Localizations.of<AppLocalizations>(context, AppLocalizations);
  }

  static const LocalizationsDelegate<AppLocalizations> delegate =
      _AppLocalizationsDelegate();

  /// A list of this localizations delegate along with the default localizations
  /// delegates.
  ///
  /// Returns a list of localizations delegates containing this delegate along with
  /// GlobalMaterialLocalizations.delegate, GlobalCupertinoLocalizations.delegate,
  /// and GlobalWidgetsLocalizations.delegate.
  ///
  /// Additional delegates can be added by appending to this list in
  /// MaterialApp. This list does not have to be used at all if a custom list
  /// of delegates is preferred or required.
  static const List<LocalizationsDelegate<dynamic>> localizationsDelegates =
      <LocalizationsDelegate<dynamic>>[
        delegate,
        GlobalMaterialLocalizations.delegate,
        GlobalCupertinoLocalizations.delegate,
        GlobalWidgetsLocalizations.delegate,
      ];

  /// A list of this localizations delegate's supported locales.
  static const List<Locale> supportedLocales = <Locale>[
    Locale('de'),
    Locale('en'),
    Locale('es'),
    Locale('fr'),
    Locale('it'),
    Locale('ru'),
  ];

  /// No description provided for @appName.
  ///
  /// In en, this message translates to:
  /// **'Bonifatus'**
  String get appName;

  /// No description provided for @loginWelcomeBack.
  ///
  /// In en, this message translates to:
  /// **'Welcome back'**
  String get loginWelcomeBack;

  /// No description provided for @loginSignInSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Sign in to your account'**
  String get loginSignInSubtitle;

  /// No description provided for @loginEmailLabel.
  ///
  /// In en, this message translates to:
  /// **'Email'**
  String get loginEmailLabel;

  /// No description provided for @loginEmailValidator.
  ///
  /// In en, this message translates to:
  /// **'Enter a valid email'**
  String get loginEmailValidator;

  /// No description provided for @loginPasswordLabel.
  ///
  /// In en, this message translates to:
  /// **'Password'**
  String get loginPasswordLabel;

  /// No description provided for @loginPasswordValidator.
  ///
  /// In en, this message translates to:
  /// **'Enter your password'**
  String get loginPasswordValidator;

  /// No description provided for @loginForgotPassword.
  ///
  /// In en, this message translates to:
  /// **'Forgot password?'**
  String get loginForgotPassword;

  /// No description provided for @loginSignInButton.
  ///
  /// In en, this message translates to:
  /// **'Sign In'**
  String get loginSignInButton;

  /// No description provided for @loginBiometricButton.
  ///
  /// In en, this message translates to:
  /// **'Sign in with Biometrics'**
  String get loginBiometricButton;

  /// No description provided for @loginNoAccountPrompt.
  ///
  /// In en, this message translates to:
  /// **'Don\'t have an account? '**
  String get loginNoAccountPrompt;

  /// No description provided for @loginSignUpLink.
  ///
  /// In en, this message translates to:
  /// **'Sign up'**
  String get loginSignUpLink;

  /// No description provided for @registerStep1Title.
  ///
  /// In en, this message translates to:
  /// **'What is your name?'**
  String get registerStep1Title;

  /// No description provided for @registerStep1Subtitle.
  ///
  /// In en, this message translates to:
  /// **'This is how you will appear to others.'**
  String get registerStep1Subtitle;

  /// No description provided for @registerFullNameLabel.
  ///
  /// In en, this message translates to:
  /// **'Full name'**
  String get registerFullNameLabel;

  /// No description provided for @registerContinueButton.
  ///
  /// In en, this message translates to:
  /// **'Continue'**
  String get registerContinueButton;

  /// No description provided for @registerStep2Title.
  ///
  /// In en, this message translates to:
  /// **'I am a...'**
  String get registerStep2Title;

  /// No description provided for @registerStep2Subtitle.
  ///
  /// In en, this message translates to:
  /// **'Choose your role to get the right experience.'**
  String get registerStep2Subtitle;

  /// No description provided for @registerRoleStudentTitle.
  ///
  /// In en, this message translates to:
  /// **'Student'**
  String get registerRoleStudentTitle;

  /// No description provided for @registerRoleStudentSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Track my grades and earn rewards'**
  String get registerRoleStudentSubtitle;

  /// No description provided for @registerRoleParentTitle.
  ///
  /// In en, this message translates to:
  /// **'Parent'**
  String get registerRoleParentTitle;

  /// No description provided for @registerRoleParentSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Set rewards and monitor my child progress'**
  String get registerRoleParentSubtitle;

  /// No description provided for @registerStep3Title.
  ///
  /// In en, this message translates to:
  /// **'Create your account'**
  String get registerStep3Title;

  /// No description provided for @registerStep3Subtitle.
  ///
  /// In en, this message translates to:
  /// **'Almost there!'**
  String get registerStep3Subtitle;

  /// No description provided for @registerEmailLabel.
  ///
  /// In en, this message translates to:
  /// **'Email'**
  String get registerEmailLabel;

  /// No description provided for @registerPasswordLabel.
  ///
  /// In en, this message translates to:
  /// **'Password'**
  String get registerPasswordLabel;

  /// No description provided for @registerConfirmPasswordLabel.
  ///
  /// In en, this message translates to:
  /// **'Confirm password'**
  String get registerConfirmPasswordLabel;

  /// No description provided for @registerCreateAccountButton.
  ///
  /// In en, this message translates to:
  /// **'Create Account'**
  String get registerCreateAccountButton;

  /// No description provided for @registerAlreadyHaveAccount.
  ///
  /// In en, this message translates to:
  /// **'Already have an account? '**
  String get registerAlreadyHaveAccount;

  /// No description provided for @registerSignInLink.
  ///
  /// In en, this message translates to:
  /// **'Sign in'**
  String get registerSignInLink;

  /// No description provided for @registerPasswordsDoNotMatch.
  ///
  /// In en, this message translates to:
  /// **'Passwords do not match'**
  String get registerPasswordsDoNotMatch;

  /// No description provided for @registerPasswordTooShort.
  ///
  /// In en, this message translates to:
  /// **'Password must be at least 12 characters'**
  String get registerPasswordTooShort;

  /// No description provided for @registerFailed.
  ///
  /// In en, this message translates to:
  /// **'Registration failed. Please try again.'**
  String get registerFailed;

  /// No description provided for @forgotPasswordAppBarTitle.
  ///
  /// In en, this message translates to:
  /// **'Reset Password'**
  String get forgotPasswordAppBarTitle;

  /// No description provided for @forgotPasswordStep1Title.
  ///
  /// In en, this message translates to:
  /// **'Forgot your password?'**
  String get forgotPasswordStep1Title;

  /// No description provided for @forgotPasswordStep1Subtitle.
  ///
  /// In en, this message translates to:
  /// **'Enter your email and we\'ll send you a reset code.'**
  String get forgotPasswordStep1Subtitle;

  /// No description provided for @forgotPasswordEmailLabel.
  ///
  /// In en, this message translates to:
  /// **'Email'**
  String get forgotPasswordEmailLabel;

  /// No description provided for @forgotPasswordSendCodeButton.
  ///
  /// In en, this message translates to:
  /// **'Send Reset Code'**
  String get forgotPasswordSendCodeButton;

  /// No description provided for @forgotPasswordStep2Title.
  ///
  /// In en, this message translates to:
  /// **'Check your email'**
  String get forgotPasswordStep2Title;

  /// No description provided for @forgotPasswordStep2Subtitle.
  ///
  /// In en, this message translates to:
  /// **'Enter the code we sent to {email}.'**
  String forgotPasswordStep2Subtitle(String email);

  /// No description provided for @forgotPasswordResetCodeLabel.
  ///
  /// In en, this message translates to:
  /// **'Reset code'**
  String get forgotPasswordResetCodeLabel;

  /// No description provided for @forgotPasswordNewPasswordLabel.
  ///
  /// In en, this message translates to:
  /// **'New password'**
  String get forgotPasswordNewPasswordLabel;

  /// No description provided for @forgotPasswordResetButton.
  ///
  /// In en, this message translates to:
  /// **'Reset Password'**
  String get forgotPasswordResetButton;

  /// No description provided for @forgotPasswordResendCode.
  ///
  /// In en, this message translates to:
  /// **'Resend code'**
  String get forgotPasswordResendCode;

  /// No description provided for @forgotPasswordUpdatedSnackbar.
  ///
  /// In en, this message translates to:
  /// **'Password updated! Sign in with your new password.'**
  String get forgotPasswordUpdatedSnackbar;

  /// No description provided for @verifyEmailAppBarTitle.
  ///
  /// In en, this message translates to:
  /// **'Verify Email'**
  String get verifyEmailAppBarTitle;

  /// No description provided for @verifyEmailTitle.
  ///
  /// In en, this message translates to:
  /// **'Check your email'**
  String get verifyEmailTitle;

  /// No description provided for @verifyEmailSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Enter the 6-digit code sent to\n{email}'**
  String verifyEmailSubtitle(String email);

  /// No description provided for @verifyEmailButton.
  ///
  /// In en, this message translates to:
  /// **'Verify'**
  String get verifyEmailButton;

  /// No description provided for @verifyEmailFailed.
  ///
  /// In en, this message translates to:
  /// **'Verification failed. Please try again.'**
  String get verifyEmailFailed;

  /// No description provided for @onboardingSkip.
  ///
  /// In en, this message translates to:
  /// **'Skip'**
  String get onboardingSkip;

  /// No description provided for @onboardingNext.
  ///
  /// In en, this message translates to:
  /// **'Next'**
  String get onboardingNext;

  /// No description provided for @onboardingGetStarted.
  ///
  /// In en, this message translates to:
  /// **'Get Started'**
  String get onboardingGetStarted;

  /// No description provided for @onboardingNoAccountPrompt.
  ///
  /// In en, this message translates to:
  /// **'Don\'t have an account? '**
  String get onboardingNoAccountPrompt;

  /// No description provided for @onboardingSignUpLink.
  ///
  /// In en, this message translates to:
  /// **'Sign up'**
  String get onboardingSignUpLink;

  /// No description provided for @onboardingPage1Title.
  ///
  /// In en, this message translates to:
  /// **'Turn grades into\nrewards'**
  String get onboardingPage1Title;

  /// No description provided for @onboardingPage1Body.
  ///
  /// In en, this message translates to:
  /// **'Students earn bonus points for every good grade. Parents set the rewards. Everyone wins.'**
  String get onboardingPage1Body;

  /// No description provided for @onboardingPage2Title.
  ///
  /// In en, this message translates to:
  /// **'Snap a grade,\nearn instantly'**
  String get onboardingPage2Title;

  /// No description provided for @onboardingPage2Body.
  ///
  /// In en, this message translates to:
  /// **'Photo any graded school work. The app reads the subject and grade automatically.'**
  String get onboardingPage2Body;

  /// No description provided for @onboardingPage3Title.
  ///
  /// In en, this message translates to:
  /// **'Track progress\ntogether'**
  String get onboardingPage3Title;

  /// No description provided for @onboardingPage3Body.
  ///
  /// In en, this message translates to:
  /// **'Parents and students see the same insights — grades, bonuses, and trends over time.'**
  String get onboardingPage3Body;

  /// No description provided for @settingsTitle.
  ///
  /// In en, this message translates to:
  /// **'Settings'**
  String get settingsTitle;

  /// No description provided for @settingsSectionPreferences.
  ///
  /// In en, this message translates to:
  /// **'Preferences'**
  String get settingsSectionPreferences;

  /// No description provided for @settingsSectionAccount.
  ///
  /// In en, this message translates to:
  /// **'Account'**
  String get settingsSectionAccount;

  /// No description provided for @settingsSectionConnectedParents.
  ///
  /// In en, this message translates to:
  /// **'Connected Parents'**
  String get settingsSectionConnectedParents;

  /// No description provided for @settingsSectionApp.
  ///
  /// In en, this message translates to:
  /// **'App'**
  String get settingsSectionApp;

  /// No description provided for @settingsAppearanceLabel.
  ///
  /// In en, this message translates to:
  /// **'Appearance'**
  String get settingsAppearanceLabel;

  /// No description provided for @settingsThemeSystem.
  ///
  /// In en, this message translates to:
  /// **'System'**
  String get settingsThemeSystem;

  /// No description provided for @settingsThemeLight.
  ///
  /// In en, this message translates to:
  /// **'Light'**
  String get settingsThemeLight;

  /// No description provided for @settingsThemeDark.
  ///
  /// In en, this message translates to:
  /// **'Dark'**
  String get settingsThemeDark;

  /// No description provided for @settingsLanguageLabel.
  ///
  /// In en, this message translates to:
  /// **'Language'**
  String get settingsLanguageLabel;

  /// No description provided for @settingsLanguageAuto.
  ///
  /// In en, this message translates to:
  /// **'Auto'**
  String get settingsLanguageAuto;

  /// No description provided for @settingsLanguageAutoSystem.
  ///
  /// In en, this message translates to:
  /// **'Auto (System)'**
  String get settingsLanguageAutoSystem;

  /// No description provided for @settingsEditProfile.
  ///
  /// In en, this message translates to:
  /// **'Edit Profile'**
  String get settingsEditProfile;

  /// No description provided for @settingsChangePassword.
  ///
  /// In en, this message translates to:
  /// **'Change Password'**
  String get settingsChangePassword;

  /// No description provided for @settingsChangeEmail.
  ///
  /// In en, this message translates to:
  /// **'Change Email'**
  String get settingsChangeEmail;

  /// No description provided for @settingsBiometricLogin.
  ///
  /// In en, this message translates to:
  /// **'Biometric Login'**
  String get settingsBiometricLogin;

  /// No description provided for @settingsBiometricVerifyFailed.
  ///
  /// In en, this message translates to:
  /// **'Biometric verification failed. Please try again.'**
  String get settingsBiometricVerifyFailed;

  /// No description provided for @settingsDeleteAccount.
  ///
  /// In en, this message translates to:
  /// **'Delete Account'**
  String get settingsDeleteAccount;

  /// No description provided for @settingsDeleteAccountDialogTitle.
  ///
  /// In en, this message translates to:
  /// **'Delete Account'**
  String get settingsDeleteAccountDialogTitle;

  /// No description provided for @settingsDeleteAccountDialogContent.
  ///
  /// In en, this message translates to:
  /// **'This will permanently delete your account and all data. This action cannot be undone.'**
  String get settingsDeleteAccountDialogContent;

  /// No description provided for @settingsDeleteAccountConfirm.
  ///
  /// In en, this message translates to:
  /// **'Delete Account'**
  String get settingsDeleteAccountConfirm;

  /// No description provided for @settingsCancel.
  ///
  /// In en, this message translates to:
  /// **'Cancel'**
  String get settingsCancel;

  /// No description provided for @settingsAbout.
  ///
  /// In en, this message translates to:
  /// **'About'**
  String get settingsAbout;

  /// No description provided for @settingsRateApp.
  ///
  /// In en, this message translates to:
  /// **'Rate Bonifatus'**
  String get settingsRateApp;

  /// No description provided for @settingsLogOut.
  ///
  /// In en, this message translates to:
  /// **'Log Out'**
  String get settingsLogOut;

  /// No description provided for @settingsNoParentsConnected.
  ///
  /// In en, this message translates to:
  /// **'No parents connected'**
  String get settingsNoParentsConnected;

  /// No description provided for @settingsScanQr.
  ///
  /// In en, this message translates to:
  /// **'Scan QR'**
  String get settingsScanQr;

  /// No description provided for @settingsAddAnotherParent.
  ///
  /// In en, this message translates to:
  /// **'Add another parent'**
  String get settingsAddAnotherParent;

  /// No description provided for @settingsScanParentQrTitle.
  ///
  /// In en, this message translates to:
  /// **'Scan Parent QR Code'**
  String get settingsScanParentQrTitle;

  /// No description provided for @settingsScanQrInstructions.
  ///
  /// In en, this message translates to:
  /// **'Point the camera at the QR code shown on the parent device'**
  String get settingsScanQrInstructions;

  /// No description provided for @settingsConnectedSince.
  ///
  /// In en, this message translates to:
  /// **'Connected {date}'**
  String settingsConnectedSince(String date);

  /// No description provided for @settingsRemoveConnection.
  ///
  /// In en, this message translates to:
  /// **'Remove connection'**
  String get settingsRemoveConnection;

  /// No description provided for @settingsRemoveConnectionTitle.
  ///
  /// In en, this message translates to:
  /// **'Remove connection'**
  String get settingsRemoveConnectionTitle;

  /// No description provided for @settingsRemoveConnectionContent.
  ///
  /// In en, this message translates to:
  /// **'Are you sure you want to remove this parent connection? This cannot be undone.'**
  String get settingsRemoveConnectionContent;

  /// No description provided for @settingsRemoveConnectionSuccess.
  ///
  /// In en, this message translates to:
  /// **'Connection removed'**
  String get settingsRemoveConnectionSuccess;

  /// No description provided for @settingsRemoveConnectionFailed.
  ///
  /// In en, this message translates to:
  /// **'Failed to remove connection'**
  String get settingsRemoveConnectionFailed;

  /// No description provided for @settingsParentConnected.
  ///
  /// In en, this message translates to:
  /// **'Parent connected!'**
  String get settingsParentConnected;

  /// No description provided for @settingsEditProfileTitle.
  ///
  /// In en, this message translates to:
  /// **'Edit Profile'**
  String get settingsEditProfileTitle;

  /// No description provided for @settingsFullName.
  ///
  /// In en, this message translates to:
  /// **'Full Name'**
  String get settingsFullName;

  /// No description provided for @settingsNameCannotBeEmpty.
  ///
  /// In en, this message translates to:
  /// **'Name cannot be empty'**
  String get settingsNameCannotBeEmpty;

  /// No description provided for @settingsProfileUpdated.
  ///
  /// In en, this message translates to:
  /// **'Profile updated'**
  String get settingsProfileUpdated;

  /// No description provided for @settingsChangePasswordTitle.
  ///
  /// In en, this message translates to:
  /// **'Change Password'**
  String get settingsChangePasswordTitle;

  /// No description provided for @settingsCurrentPassword.
  ///
  /// In en, this message translates to:
  /// **'Current Password'**
  String get settingsCurrentPassword;

  /// No description provided for @settingsEnterCurrentPassword.
  ///
  /// In en, this message translates to:
  /// **'Enter your current password'**
  String get settingsEnterCurrentPassword;

  /// No description provided for @settingsNewPassword.
  ///
  /// In en, this message translates to:
  /// **'New Password'**
  String get settingsNewPassword;

  /// No description provided for @settingsConfirmPassword.
  ///
  /// In en, this message translates to:
  /// **'Confirm Password'**
  String get settingsConfirmPassword;

  /// No description provided for @settingsEnterPassword.
  ///
  /// In en, this message translates to:
  /// **'Enter a password'**
  String get settingsEnterPassword;

  /// No description provided for @settingsMin12Chars.
  ///
  /// In en, this message translates to:
  /// **'Minimum 12 characters'**
  String get settingsMin12Chars;

  /// No description provided for @settingsPasswordsDoNotMatch.
  ///
  /// In en, this message translates to:
  /// **'Passwords do not match'**
  String get settingsPasswordsDoNotMatch;

  /// No description provided for @settingsPasswordChanged.
  ///
  /// In en, this message translates to:
  /// **'Password changed'**
  String get settingsPasswordChanged;

  /// No description provided for @settingsChangeEmailTitle.
  ///
  /// In en, this message translates to:
  /// **'Change Email'**
  String get settingsChangeEmailTitle;

  /// No description provided for @settingsNewEmailAddress.
  ///
  /// In en, this message translates to:
  /// **'New Email Address'**
  String get settingsNewEmailAddress;

  /// No description provided for @settingsEnterEmail.
  ///
  /// In en, this message translates to:
  /// **'Enter an email'**
  String get settingsEnterEmail;

  /// No description provided for @settingsEnterValidEmail.
  ///
  /// In en, this message translates to:
  /// **'Enter a valid email'**
  String get settingsEnterValidEmail;

  /// No description provided for @settingsSendVerificationCode.
  ///
  /// In en, this message translates to:
  /// **'Send Verification Code'**
  String get settingsSendVerificationCode;

  /// No description provided for @settingsSending.
  ///
  /// In en, this message translates to:
  /// **'Sending…'**
  String get settingsSending;

  /// No description provided for @settingsCodeSentTo.
  ///
  /// In en, this message translates to:
  /// **'We sent a 6-digit code to {email}.'**
  String settingsCodeSentTo(String email);

  /// No description provided for @settingsVerificationCode.
  ///
  /// In en, this message translates to:
  /// **'Verification Code'**
  String get settingsVerificationCode;

  /// No description provided for @settingsEnter6DigitCode.
  ///
  /// In en, this message translates to:
  /// **'Enter the 6-digit code'**
  String get settingsEnter6DigitCode;

  /// No description provided for @settingsEmailUpdated.
  ///
  /// In en, this message translates to:
  /// **'Email updated'**
  String get settingsEmailUpdated;

  /// No description provided for @settingsInvalidCode.
  ///
  /// In en, this message translates to:
  /// **'Invalid or expired code. Please try again.'**
  String get settingsInvalidCode;

  /// No description provided for @settingsSave.
  ///
  /// In en, this message translates to:
  /// **'Save'**
  String get settingsSave;

  /// No description provided for @settingsDeleteAccountFailed.
  ///
  /// In en, this message translates to:
  /// **'Failed to delete account: {error}'**
  String settingsDeleteAccountFailed(String error);

  /// No description provided for @settingsAboutLegalese.
  ///
  /// In en, this message translates to:
  /// **'Grade rewards tracker for students'**
  String get settingsAboutLegalese;

  /// No description provided for @settingsAboutAppName.
  ///
  /// In en, this message translates to:
  /// **'Bonifatus'**
  String get settingsAboutAppName;

  /// No description provided for @settingsGradingConfig.
  ///
  /// In en, this message translates to:
  /// **'Grading Config'**
  String get settingsGradingConfig;

  /// No description provided for @settingsGradingConfigSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Grade tier multipliers'**
  String get settingsGradingConfigSubtitle;

  /// No description provided for @settingsGradeTierMultipliers.
  ///
  /// In en, this message translates to:
  /// **'Grade Tier Multipliers'**
  String get settingsGradeTierMultipliers;

  /// No description provided for @settingsEditMultiplier.
  ///
  /// In en, this message translates to:
  /// **'Edit Multiplier: {label}'**
  String settingsEditMultiplier(String label);

  /// No description provided for @settingsTierBestLabel.
  ///
  /// In en, this message translates to:
  /// **'Best (Grade 1–2)'**
  String get settingsTierBestLabel;

  /// No description provided for @settingsTierSecondLabel.
  ///
  /// In en, this message translates to:
  /// **'Second (Grade 3)'**
  String get settingsTierSecondLabel;

  /// No description provided for @settingsTierThirdLabel.
  ///
  /// In en, this message translates to:
  /// **'Third (Grade 4)'**
  String get settingsTierThirdLabel;

  /// No description provided for @settingsTierBelowLabel.
  ///
  /// In en, this message translates to:
  /// **'Below Average (Grade 5–6)'**
  String get settingsTierBelowLabel;

  /// No description provided for @settingsFailedToLoadChildren.
  ///
  /// In en, this message translates to:
  /// **'Failed to load children'**
  String get settingsFailedToLoadChildren;

  /// No description provided for @settingsNoChildrenConnected.
  ///
  /// In en, this message translates to:
  /// **'No children connected'**
  String get settingsNoChildrenConnected;

  /// No description provided for @dashboardHiName.
  ///
  /// In en, this message translates to:
  /// **'Hi {name} 👋'**
  String dashboardHiName(String name);

  /// No description provided for @dashboardSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Track your grades, earn rewards'**
  String get dashboardSubtitle;

  /// No description provided for @dashboardThisWeek.
  ///
  /// In en, this message translates to:
  /// **'This Week'**
  String get dashboardThisWeek;

  /// No description provided for @dashboardRecentNotes.
  ///
  /// In en, this message translates to:
  /// **'Recent Notes'**
  String get dashboardRecentNotes;

  /// No description provided for @dashboardSavedResults.
  ///
  /// In en, this message translates to:
  /// **'Saved Results'**
  String get dashboardSavedResults;

  /// No description provided for @dashboardQuickCalculate.
  ///
  /// In en, this message translates to:
  /// **'Quick Calculate'**
  String get dashboardQuickCalculate;

  /// No description provided for @dashboardCouldNotLoadNotes.
  ///
  /// In en, this message translates to:
  /// **'Could not load notes'**
  String get dashboardCouldNotLoadNotes;

  /// No description provided for @dashboardNoNotesYet.
  ///
  /// In en, this message translates to:
  /// **'No notes yet'**
  String get dashboardNoNotesYet;

  /// No description provided for @dashboardCouldNotLoadResults.
  ///
  /// In en, this message translates to:
  /// **'Could not load results'**
  String get dashboardCouldNotLoadResults;

  /// No description provided for @dashboardNoSavedResultsYet.
  ///
  /// In en, this message translates to:
  /// **'No saved results yet'**
  String get dashboardNoSavedResultsYet;

  /// No description provided for @calculatorTitle.
  ///
  /// In en, this message translates to:
  /// **'Grade Calculator'**
  String get calculatorTitle;

  /// No description provided for @calculatorGradingSystem.
  ///
  /// In en, this message translates to:
  /// **'Grading System'**
  String get calculatorGradingSystem;

  /// No description provided for @calculatorClass.
  ///
  /// In en, this message translates to:
  /// **'Class'**
  String get calculatorClass;

  /// No description provided for @calculatorTerm.
  ///
  /// In en, this message translates to:
  /// **'Term'**
  String get calculatorTerm;

  /// No description provided for @calculatorSchoolYear.
  ///
  /// In en, this message translates to:
  /// **'School Year'**
  String get calculatorSchoolYear;

  /// No description provided for @calculatorLabelOptional.
  ///
  /// In en, this message translates to:
  /// **'Label (optional)'**
  String get calculatorLabelOptional;

  /// No description provided for @calculatorGradePlanner.
  ///
  /// In en, this message translates to:
  /// **'Grade Planner'**
  String get calculatorGradePlanner;

  /// No description provided for @calculatorGradePlannerHint.
  ///
  /// In en, this message translates to:
  /// **'Set your class and term above, then tap \"Add Subject\" to enter grades and see your bonus.'**
  String get calculatorGradePlannerHint;

  /// No description provided for @calculatorAddSubject.
  ///
  /// In en, this message translates to:
  /// **'Add Subject'**
  String get calculatorAddSubject;

  /// No description provided for @calculatorSearchSubjects.
  ///
  /// In en, this message translates to:
  /// **'Search subjects…'**
  String get calculatorSearchSubjects;

  /// No description provided for @calculatorGradeLabel.
  ///
  /// In en, this message translates to:
  /// **'Grade'**
  String get calculatorGradeLabel;

  /// No description provided for @calculatorWeightLabel.
  ///
  /// In en, this message translates to:
  /// **'Weight'**
  String get calculatorWeightLabel;

  /// No description provided for @calculatorWeightTooltip.
  ///
  /// In en, this message translates to:
  /// **'Higher weight = more bonus. Use 2× for harder exams.'**
  String get calculatorWeightTooltip;

  /// No description provided for @calculatorSelectSubjectValidator.
  ///
  /// In en, this message translates to:
  /// **'Please select a subject'**
  String get calculatorSelectSubjectValidator;

  /// No description provided for @calculatorSelectGradeValidator.
  ///
  /// In en, this message translates to:
  /// **'Please select a grade'**
  String get calculatorSelectGradeValidator;

  /// No description provided for @calculatorCoreSubjects.
  ///
  /// In en, this message translates to:
  /// **'Core Subjects'**
  String get calculatorCoreSubjects;

  /// No description provided for @calculatorOther.
  ///
  /// In en, this message translates to:
  /// **'Other'**
  String get calculatorOther;

  /// No description provided for @calculatorTotalBonus.
  ///
  /// In en, this message translates to:
  /// **'Total Bonus'**
  String get calculatorTotalBonus;

  /// No description provided for @calculatorSaveResult.
  ///
  /// In en, this message translates to:
  /// **'Save Result'**
  String get calculatorSaveResult;

  /// No description provided for @calculatorResultSaved.
  ///
  /// In en, this message translates to:
  /// **'Result saved!'**
  String get calculatorResultSaved;

  /// No description provided for @calculatorSaveChanges.
  ///
  /// In en, this message translates to:
  /// **'Save Changes'**
  String get calculatorSaveChanges;

  /// No description provided for @calculatorTierExcellent.
  ///
  /// In en, this message translates to:
  /// **'Excellent'**
  String get calculatorTierExcellent;

  /// No description provided for @calculatorTierGood.
  ///
  /// In en, this message translates to:
  /// **'Good'**
  String get calculatorTierGood;

  /// No description provided for @calculatorTierSatisfactory.
  ///
  /// In en, this message translates to:
  /// **'Satisfactory'**
  String get calculatorTierSatisfactory;

  /// No description provided for @calculatorTierBelow.
  ///
  /// In en, this message translates to:
  /// **'Below threshold'**
  String get calculatorTierBelow;

  /// No description provided for @calculatorSettingsTooltip.
  ///
  /// In en, this message translates to:
  /// **'Settings'**
  String get calculatorSettingsTooltip;

  /// No description provided for @notesTitle.
  ///
  /// In en, this message translates to:
  /// **'Notes'**
  String get notesTitle;

  /// No description provided for @notesNoNotesYet.
  ///
  /// In en, this message translates to:
  /// **'No notes yet'**
  String get notesNoNotesYet;

  /// No description provided for @notesTapToCaptureFirst.
  ///
  /// In en, this message translates to:
  /// **'Tap + to capture your first grade'**
  String get notesTapToCaptureFirst;

  /// No description provided for @notesFailedToLoad.
  ///
  /// In en, this message translates to:
  /// **'Failed to load notes'**
  String get notesFailedToLoad;

  /// No description provided for @genericRetry.
  ///
  /// In en, this message translates to:
  /// **'Retry'**
  String get genericRetry;

  /// No description provided for @notesRetry.
  ///
  /// In en, this message translates to:
  /// **'Retry'**
  String get notesRetry;

  /// No description provided for @notesViewCycleSummary.
  ///
  /// In en, this message translates to:
  /// **'View Cycle Summary'**
  String get notesViewCycleSummary;

  /// No description provided for @notesDeleteGradeTitle.
  ///
  /// In en, this message translates to:
  /// **'Delete Grade'**
  String get notesDeleteGradeTitle;

  /// No description provided for @notesDeleteGradeConfirm.
  ///
  /// In en, this message translates to:
  /// **'Are you sure you want to delete this grade?'**
  String get notesDeleteGradeConfirm;

  /// No description provided for @notesDelete.
  ///
  /// In en, this message translates to:
  /// **'Delete'**
  String get notesDelete;

  /// No description provided for @notesCancel.
  ///
  /// In en, this message translates to:
  /// **'Cancel'**
  String get notesCancel;

  /// No description provided for @notesThisWeek.
  ///
  /// In en, this message translates to:
  /// **'This Week'**
  String get notesThisWeek;

  /// No description provided for @notesLastWeek.
  ///
  /// In en, this message translates to:
  /// **'Last Week'**
  String get notesLastWeek;

  /// No description provided for @noteDetailTitle.
  ///
  /// In en, this message translates to:
  /// **'Note Detail'**
  String get noteDetailTitle;

  /// No description provided for @noteDetailCouldNotLoad.
  ///
  /// In en, this message translates to:
  /// **'Could not load note'**
  String get noteDetailCouldNotLoad;

  /// No description provided for @noteDetailNotFound.
  ///
  /// In en, this message translates to:
  /// **'Grade not found'**
  String get noteDetailNotFound;

  /// No description provided for @noteDetailDateCaptured.
  ///
  /// In en, this message translates to:
  /// **'Date Captured'**
  String get noteDetailDateCaptured;

  /// No description provided for @noteDetailQualityTier.
  ///
  /// In en, this message translates to:
  /// **'Quality Tier'**
  String get noteDetailQualityTier;

  /// No description provided for @noteDetailSettlement.
  ///
  /// In en, this message translates to:
  /// **'Settlement'**
  String get noteDetailSettlement;

  /// No description provided for @noteDetailSettled.
  ///
  /// In en, this message translates to:
  /// **'Settled'**
  String get noteDetailSettled;

  /// No description provided for @noteDetailPending.
  ///
  /// In en, this message translates to:
  /// **'Pending'**
  String get noteDetailPending;

  /// No description provided for @noteDetailTier1.
  ///
  /// In en, this message translates to:
  /// **'Tier 1 — Excellent'**
  String get noteDetailTier1;

  /// No description provided for @noteDetailTier2.
  ///
  /// In en, this message translates to:
  /// **'Tier 2 — Good'**
  String get noteDetailTier2;

  /// No description provided for @noteDetailTier3.
  ///
  /// In en, this message translates to:
  /// **'Tier 3 — Satisfactory'**
  String get noteDetailTier3;

  /// No description provided for @noteDetailTierBelow.
  ///
  /// In en, this message translates to:
  /// **'Below Threshold'**
  String get noteDetailTierBelow;

  /// No description provided for @noteDetailDeleteTitle.
  ///
  /// In en, this message translates to:
  /// **'Delete Note'**
  String get noteDetailDeleteTitle;

  /// No description provided for @noteDetailDeleteConfirm.
  ///
  /// In en, this message translates to:
  /// **'Are you sure you want to delete this note? This action cannot be undone.'**
  String get noteDetailDeleteConfirm;

  /// No description provided for @noteDetailDelete.
  ///
  /// In en, this message translates to:
  /// **'Delete'**
  String get noteDetailDelete;

  /// No description provided for @noteDetailCancel.
  ///
  /// In en, this message translates to:
  /// **'Cancel'**
  String get noteDetailCancel;

  /// No description provided for @captureTitle.
  ///
  /// In en, this message translates to:
  /// **'Capture Grade'**
  String get captureTitle;

  /// No description provided for @capturePositionGrade.
  ///
  /// In en, this message translates to:
  /// **'Position the grade so it is clearly visible'**
  String get capturePositionGrade;

  /// No description provided for @captureChooseFromGallery.
  ///
  /// In en, this message translates to:
  /// **'Choose from Gallery'**
  String get captureChooseFromGallery;

  /// No description provided for @captureTakePhoto.
  ///
  /// In en, this message translates to:
  /// **'Take Photo'**
  String get captureTakePhoto;

  /// No description provided for @captureLoadingEntry.
  ///
  /// In en, this message translates to:
  /// **'Loading grade entry...'**
  String get captureLoadingEntry;

  /// No description provided for @captureEnterGrade.
  ///
  /// In en, this message translates to:
  /// **'Enter Grade'**
  String get captureEnterGrade;

  /// No description provided for @captureSelectSubjectGrade.
  ///
  /// In en, this message translates to:
  /// **'Select the subject and grade value'**
  String get captureSelectSubjectGrade;

  /// No description provided for @captureSubjectLabel.
  ///
  /// In en, this message translates to:
  /// **'Subject'**
  String get captureSubjectLabel;

  /// No description provided for @captureGradeLabel.
  ///
  /// In en, this message translates to:
  /// **'Grade'**
  String get captureGradeLabel;

  /// No description provided for @captureNoSubjectsLoaded.
  ///
  /// In en, this message translates to:
  /// **'No subjects loaded'**
  String get captureNoSubjectsLoaded;

  /// No description provided for @captureSelectSubjectAndGrade.
  ///
  /// In en, this message translates to:
  /// **'Please select a subject and grade'**
  String get captureSelectSubjectAndGrade;

  /// No description provided for @captureSaveGrade.
  ///
  /// In en, this message translates to:
  /// **'Save Grade'**
  String get captureSaveGrade;

  /// No description provided for @captureCancel.
  ///
  /// In en, this message translates to:
  /// **'Cancel'**
  String get captureCancel;

  /// No description provided for @cycleSummaryTitle.
  ///
  /// In en, this message translates to:
  /// **'Cycle Summary'**
  String get cycleSummaryTitle;

  /// No description provided for @cycleSummaryCouldNotLoad.
  ///
  /// In en, this message translates to:
  /// **'Could not load grades'**
  String get cycleSummaryCouldNotLoad;

  /// No description provided for @cycleSummaryWeekly.
  ///
  /// In en, this message translates to:
  /// **'Weekly'**
  String get cycleSummaryWeekly;

  /// No description provided for @cycleSummaryNotesInCycle.
  ///
  /// In en, this message translates to:
  /// **'Notes in this Cycle'**
  String get cycleSummaryNotesInCycle;

  /// No description provided for @cycleSummaryNoGrades.
  ///
  /// In en, this message translates to:
  /// **'No grades in this period'**
  String get cycleSummaryNoGrades;

  /// No description provided for @cycleSummaryPositive.
  ///
  /// In en, this message translates to:
  /// **'Positive'**
  String get cycleSummaryPositive;

  /// No description provided for @cycleSummaryNet.
  ///
  /// In en, this message translates to:
  /// **'Net'**
  String get cycleSummaryNet;

  /// No description provided for @resultsTitle.
  ///
  /// In en, this message translates to:
  /// **'Saved Results'**
  String get resultsTitle;

  /// No description provided for @resultsFailedToLoad.
  ///
  /// In en, this message translates to:
  /// **'Failed to load results'**
  String get resultsFailedToLoad;

  /// No description provided for @resultsRetry.
  ///
  /// In en, this message translates to:
  /// **'Retry'**
  String get resultsRetry;

  /// No description provided for @resultsNoResults.
  ///
  /// In en, this message translates to:
  /// **'No saved results yet'**
  String get resultsNoResults;

  /// No description provided for @resultsUseCalculator.
  ///
  /// In en, this message translates to:
  /// **'Use the calculator to save your first term result.'**
  String get resultsUseCalculator;

  /// No description provided for @resultsOpenCalculator.
  ///
  /// In en, this message translates to:
  /// **'Open Calculator'**
  String get resultsOpenCalculator;

  /// No description provided for @termDetailTitle.
  ///
  /// In en, this message translates to:
  /// **'Term Result'**
  String get termDetailTitle;

  /// No description provided for @termDetailCouldNotLoad.
  ///
  /// In en, this message translates to:
  /// **'Could not load term'**
  String get termDetailCouldNotLoad;

  /// No description provided for @termDetailNotFound.
  ///
  /// In en, this message translates to:
  /// **'Term not found'**
  String get termDetailNotFound;

  /// No description provided for @termDetailAverage.
  ///
  /// In en, this message translates to:
  /// **'Average'**
  String get termDetailAverage;

  /// No description provided for @termDetailBonus.
  ///
  /// In en, this message translates to:
  /// **'Bonus'**
  String get termDetailBonus;

  /// No description provided for @termDetailSubjects.
  ///
  /// In en, this message translates to:
  /// **'Subjects'**
  String get termDetailSubjects;

  /// No description provided for @termDetailSubjectBreakdown.
  ///
  /// In en, this message translates to:
  /// **'Subject Breakdown'**
  String get termDetailSubjectBreakdown;

  /// No description provided for @insightsTitle.
  ///
  /// In en, this message translates to:
  /// **'Insights'**
  String get insightsTitle;

  /// No description provided for @insightsFailedToLoad.
  ///
  /// In en, this message translates to:
  /// **'Failed to load insights'**
  String get insightsFailedToLoad;

  /// No description provided for @insightsRetry.
  ///
  /// In en, this message translates to:
  /// **'Retry'**
  String get insightsRetry;

  /// No description provided for @insightsNoGradesYet.
  ///
  /// In en, this message translates to:
  /// **'No grades yet'**
  String get insightsNoGradesYet;

  /// No description provided for @insightsAddGradesHint.
  ///
  /// In en, this message translates to:
  /// **'Add grades in the Notes tab to see insights.'**
  String get insightsAddGradesHint;

  /// No description provided for @insightsBonusPointsLastMonths.
  ///
  /// In en, this message translates to:
  /// **'Bonus Points — Last 6 Months'**
  String get insightsBonusPointsLastMonths;

  /// No description provided for @insightsNoBonusPoints.
  ///
  /// In en, this message translates to:
  /// **'No bonus points in the last 6 months'**
  String get insightsNoBonusPoints;

  /// No description provided for @insightsGradeDistribution.
  ///
  /// In en, this message translates to:
  /// **'Grade Distribution'**
  String get insightsGradeDistribution;

  /// No description provided for @insightsThisWeek.
  ///
  /// In en, this message translates to:
  /// **'This Week'**
  String get insightsThisWeek;

  /// No description provided for @insightsAllTime.
  ///
  /// In en, this message translates to:
  /// **'All Time'**
  String get insightsAllTime;

  /// No description provided for @insightsGrades.
  ///
  /// In en, this message translates to:
  /// **'Grades'**
  String get insightsGrades;

  /// No description provided for @insightsEarned.
  ///
  /// In en, this message translates to:
  /// **'Earned'**
  String get insightsEarned;

  /// No description provided for @insightsUnsettled.
  ///
  /// In en, this message translates to:
  /// **'Unsettled'**
  String get insightsUnsettled;

  /// No description provided for @insightsTotalPts.
  ///
  /// In en, this message translates to:
  /// **'Total Pts'**
  String get insightsTotalPts;

  /// No description provided for @insightsPending.
  ///
  /// In en, this message translates to:
  /// **'Pending'**
  String get insightsPending;

  /// No description provided for @periodWeek.
  ///
  /// In en, this message translates to:
  /// **'Week'**
  String get periodWeek;

  /// No description provided for @periodMonth.
  ///
  /// In en, this message translates to:
  /// **'Month'**
  String get periodMonth;

  /// No description provided for @periodAllTime.
  ///
  /// In en, this message translates to:
  /// **'All time'**
  String get periodAllTime;

  /// No description provided for @insightsTierBest.
  ///
  /// In en, this message translates to:
  /// **'Best (1–1.4)'**
  String get insightsTierBest;

  /// No description provided for @insightsTierGood.
  ///
  /// In en, this message translates to:
  /// **'Good (1.5–2.4)'**
  String get insightsTierGood;

  /// No description provided for @insightsTierOk.
  ///
  /// In en, this message translates to:
  /// **'OK (2.5–3.4)'**
  String get insightsTierOk;

  /// No description provided for @insightsTierBelow.
  ///
  /// In en, this message translates to:
  /// **'Below (3.5+)'**
  String get insightsTierBelow;

  /// No description provided for @parentDashboardHiName.
  ///
  /// In en, this message translates to:
  /// **'Hi {name}'**
  String parentDashboardHiName(String name);

  /// No description provided for @parentDashboardOverview.
  ///
  /// In en, this message translates to:
  /// **'Overview of your children'**
  String get parentDashboardOverview;

  /// No description provided for @parentDashboardSummary.
  ///
  /// In en, this message translates to:
  /// **'Summary'**
  String get parentDashboardSummary;

  /// No description provided for @parentDashboardChildren.
  ///
  /// In en, this message translates to:
  /// **'Children'**
  String get parentDashboardChildren;

  /// No description provided for @parentDashboardPending.
  ///
  /// In en, this message translates to:
  /// **'Pending'**
  String get parentDashboardPending;

  /// No description provided for @parentDashboardGrades.
  ///
  /// In en, this message translates to:
  /// **'Grades'**
  String get parentDashboardGrades;

  /// No description provided for @parentDashboardChildrenOverview.
  ///
  /// In en, this message translates to:
  /// **'Children Overview'**
  String get parentDashboardChildrenOverview;

  /// No description provided for @parentDashboardRecentGrade.
  ///
  /// In en, this message translates to:
  /// **'Recent grade'**
  String get parentDashboardRecentGrade;

  /// No description provided for @parentDashboardCouldNotLoadChildren.
  ///
  /// In en, this message translates to:
  /// **'Could not load children data'**
  String get parentDashboardCouldNotLoadChildren;

  /// No description provided for @childrenTitle.
  ///
  /// In en, this message translates to:
  /// **'Children'**
  String get childrenTitle;

  /// No description provided for @childrenNoChildrenConnected.
  ///
  /// In en, this message translates to:
  /// **'No children connected'**
  String get childrenNoChildrenConnected;

  /// No description provided for @childrenShareQrHint.
  ///
  /// In en, this message translates to:
  /// **'Share an invite QR code to connect with a student'**
  String get childrenShareQrHint;

  /// No description provided for @childrenShowInviteQr.
  ///
  /// In en, this message translates to:
  /// **'Show Invite QR'**
  String get childrenShowInviteQr;

  /// No description provided for @childrenInviteStudent.
  ///
  /// In en, this message translates to:
  /// **'Invite a Student'**
  String get childrenInviteStudent;

  /// No description provided for @childrenFailedToCreateInvite.
  ///
  /// In en, this message translates to:
  /// **'Failed to create invite'**
  String get childrenFailedToCreateInvite;

  /// No description provided for @childrenRetry.
  ///
  /// In en, this message translates to:
  /// **'Retry'**
  String get childrenRetry;

  /// No description provided for @childrenClose.
  ///
  /// In en, this message translates to:
  /// **'Close'**
  String get childrenClose;

  /// No description provided for @childrenFailedToLoad.
  ///
  /// In en, this message translates to:
  /// **'Failed to load children'**
  String get childrenFailedToLoad;

  /// No description provided for @childDetailTitle.
  ///
  /// In en, this message translates to:
  /// **'Child Detail'**
  String get childDetailTitle;

  /// No description provided for @childDetailCouldNotLoad.
  ///
  /// In en, this message translates to:
  /// **'Could not load data'**
  String get childDetailCouldNotLoad;

  /// No description provided for @childDetailNotFound.
  ///
  /// In en, this message translates to:
  /// **'Child not found'**
  String get childDetailNotFound;

  /// No description provided for @childDetailTermResults.
  ///
  /// In en, this message translates to:
  /// **'Term Results'**
  String get childDetailTermResults;

  /// No description provided for @childDetailNoTermResults.
  ///
  /// In en, this message translates to:
  /// **'No term results saved yet.'**
  String get childDetailNoTermResults;

  /// No description provided for @childDetailCouldNotLoadTermResults.
  ///
  /// In en, this message translates to:
  /// **'Could not load term results'**
  String get childDetailCouldNotLoadTermResults;

  /// No description provided for @childDetailQuickGrades.
  ///
  /// In en, this message translates to:
  /// **'Test Reports'**
  String get childDetailQuickGrades;

  /// No description provided for @childDetailNoQuickGrades.
  ///
  /// In en, this message translates to:
  /// **'No test reports yet'**
  String get childDetailNoQuickGrades;

  /// No description provided for @childDetailGrades.
  ///
  /// In en, this message translates to:
  /// **'Grades'**
  String get childDetailGrades;

  /// No description provided for @childDetailTotalPts.
  ///
  /// In en, this message translates to:
  /// **'Total Pts'**
  String get childDetailTotalPts;

  /// No description provided for @childDetailPending.
  ///
  /// In en, this message translates to:
  /// **'Pending'**
  String get childDetailPending;

  /// No description provided for @childDetailSettled.
  ///
  /// In en, this message translates to:
  /// **'Settled'**
  String get childDetailSettled;

  /// No description provided for @childDetailBonus.
  ///
  /// In en, this message translates to:
  /// **'Bonus'**
  String get childDetailBonus;

  /// No description provided for @childDetailStatus.
  ///
  /// In en, this message translates to:
  /// **'Status'**
  String get childDetailStatus;

  /// No description provided for @rewardsTitle.
  ///
  /// In en, this message translates to:
  /// **'Rewards'**
  String get rewardsTitle;

  /// No description provided for @rewardsTabQuickGrades.
  ///
  /// In en, this message translates to:
  /// **'Quick Grades'**
  String get rewardsTabQuickGrades;

  /// No description provided for @rewardsTabGrades.
  ///
  /// In en, this message translates to:
  /// **'Grades'**
  String get rewardsTabGrades;

  /// No description provided for @rewardsTabSummary.
  ///
  /// In en, this message translates to:
  /// **'Summary'**
  String get rewardsTabSummary;

  /// No description provided for @rewardsTabHistory.
  ///
  /// In en, this message translates to:
  /// **'History'**
  String get rewardsTabHistory;

  /// No description provided for @rewardsHistoryEmpty.
  ///
  /// In en, this message translates to:
  /// **'No settlements yet'**
  String get rewardsHistoryEmpty;

  /// No description provided for @rewardsBadgeTerm.
  ///
  /// In en, this message translates to:
  /// **'Term'**
  String get rewardsBadgeTerm;

  /// No description provided for @rewardsNoChildrenConnected.
  ///
  /// In en, this message translates to:
  /// **'No children connected'**
  String get rewardsNoChildrenConnected;

  /// No description provided for @rewardsFailedToLoadData.
  ///
  /// In en, this message translates to:
  /// **'Failed to load rewards data'**
  String get rewardsFailedToLoadData;

  /// No description provided for @rewardsRetry.
  ///
  /// In en, this message translates to:
  /// **'Retry'**
  String get rewardsRetry;

  /// No description provided for @rewardsNoPendingGrades.
  ///
  /// In en, this message translates to:
  /// **'No pending grades'**
  String get rewardsNoPendingGrades;

  /// No description provided for @rewardsSettle.
  ///
  /// In en, this message translates to:
  /// **'Settle'**
  String get rewardsSettle;

  /// No description provided for @rewardsSettleBonusFor.
  ///
  /// In en, this message translates to:
  /// **'Settle Bonus for {childName}'**
  String rewardsSettleBonusFor(String childName);

  /// No description provided for @rewardsAmountToTransfer.
  ///
  /// In en, this message translates to:
  /// **'Amount to transfer'**
  String get rewardsAmountToTransfer;

  /// No description provided for @rewardsCancel.
  ///
  /// In en, this message translates to:
  /// **'Cancel'**
  String get rewardsCancel;

  /// No description provided for @rewardsConfirmSettle.
  ///
  /// In en, this message translates to:
  /// **'Confirm Settle'**
  String get rewardsConfirmSettle;

  /// No description provided for @rewardsSettled.
  ///
  /// In en, this message translates to:
  /// **'Settled!'**
  String get rewardsSettled;

  /// No description provided for @rewardsSectionTermGrades.
  ///
  /// In en, this message translates to:
  /// **'Term Grades'**
  String get rewardsSectionTermGrades;

  /// No description provided for @rewardsSectionNotesWeek.
  ///
  /// In en, this message translates to:
  /// **'Notes — {weekRange}'**
  String rewardsSectionNotesWeek(String weekRange);

  /// No description provided for @rewardsGroupSettleBonusFor.
  ///
  /// In en, this message translates to:
  /// **'Settle {label} for {childName}'**
  String rewardsGroupSettleBonusFor(String label, String childName);

  /// No description provided for @childrenSearchPlaceholder.
  ///
  /// In en, this message translates to:
  /// **'Search children...'**
  String get childrenSearchPlaceholder;

  /// No description provided for @insightsFilterAll.
  ///
  /// In en, this message translates to:
  /// **'All'**
  String get insightsFilterAll;

  /// No description provided for @parentInsightsTitle.
  ///
  /// In en, this message translates to:
  /// **'Insights'**
  String get parentInsightsTitle;

  /// No description provided for @parentInsightsFailedToLoad.
  ///
  /// In en, this message translates to:
  /// **'Failed to load insights'**
  String get parentInsightsFailedToLoad;

  /// No description provided for @parentInsightsRetry.
  ///
  /// In en, this message translates to:
  /// **'Retry'**
  String get parentInsightsRetry;

  /// No description provided for @parentInsightsNoInsights.
  ///
  /// In en, this message translates to:
  /// **'No insights yet'**
  String get parentInsightsNoInsights;

  /// No description provided for @parentInsightsNoInsightsHint.
  ///
  /// In en, this message translates to:
  /// **'Connect children to see their grade insights'**
  String get parentInsightsNoInsightsHint;

  /// No description provided for @parentInsightsAllChildrenSummary.
  ///
  /// In en, this message translates to:
  /// **'All Children — Summary'**
  String get parentInsightsAllChildrenSummary;

  /// No description provided for @parentInsightsTotalEarned.
  ///
  /// In en, this message translates to:
  /// **'Total Earned'**
  String get parentInsightsTotalEarned;

  /// No description provided for @parentInsightsPending.
  ///
  /// In en, this message translates to:
  /// **'Pending'**
  String get parentInsightsPending;

  /// No description provided for @parentInsightsChildren.
  ///
  /// In en, this message translates to:
  /// **'Children'**
  String get parentInsightsChildren;

  /// No description provided for @insightsReadyToSettle.
  ///
  /// In en, this message translates to:
  /// **'Ready to Settle'**
  String get insightsReadyToSettle;

  /// No description provided for @insightsRecentActivity.
  ///
  /// In en, this message translates to:
  /// **'Recent Activity'**
  String get insightsRecentActivity;

  /// No description provided for @insightsPendingPts.
  ///
  /// In en, this message translates to:
  /// **'Pending pts'**
  String get insightsPendingPts;

  /// No description provided for @insightsUnsettledGrades.
  ///
  /// In en, this message translates to:
  /// **'Unsettled'**
  String get insightsUnsettledGrades;

  /// No description provided for @insightsToday.
  ///
  /// In en, this message translates to:
  /// **'Today'**
  String get insightsToday;

  /// No description provided for @insightsYesterday.
  ///
  /// In en, this message translates to:
  /// **'Yesterday'**
  String get insightsYesterday;

  /// No description provided for @insightsDaysAgo.
  ///
  /// In en, this message translates to:
  /// **'{days, plural, =1{1 day ago} other{{days} days ago}}'**
  String insightsDaysAgo(int days);

  /// No description provided for @insightsNote.
  ///
  /// In en, this message translates to:
  /// **'note'**
  String get insightsNote;

  /// No description provided for @insightsNotes.
  ///
  /// In en, this message translates to:
  /// **'notes'**
  String get insightsNotes;

  /// No description provided for @rewardsSettleAmount.
  ///
  /// In en, this message translates to:
  /// **'Settle · {pts} pts'**
  String rewardsSettleAmount(num pts);

  /// No description provided for @navHome.
  ///
  /// In en, this message translates to:
  /// **'Home'**
  String get navHome;

  /// No description provided for @navCalculator.
  ///
  /// In en, this message translates to:
  /// **'Calculator'**
  String get navCalculator;

  /// No description provided for @parentDashboardChildSubtitle.
  ///
  /// In en, this message translates to:
  /// **'{count} grades · {pts} pts pending'**
  String parentDashboardChildSubtitle(int count, num pts);

  /// No description provided for @homeActionCenterSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Here\'s what needs your attention'**
  String get homeActionCenterSubtitle;

  /// No description provided for @homeUnsettledBannerTitle.
  ///
  /// In en, this message translates to:
  /// **'{pts} pts ready to settle'**
  String homeUnsettledBannerTitle(num pts);

  /// No description provided for @homeUnsettledBannerSub.
  ///
  /// In en, this message translates to:
  /// **'{count} unsettled items'**
  String homeUnsettledBannerSub(int count);

  /// No description provided for @homeGoToInsights.
  ///
  /// In en, this message translates to:
  /// **'Go to Insights'**
  String get homeGoToInsights;

  /// No description provided for @homeTopPendingSection.
  ///
  /// In en, this message translates to:
  /// **'Top pending'**
  String get homeTopPendingSection;

  /// No description provided for @homeActiveTodaySection.
  ///
  /// In en, this message translates to:
  /// **'Active today'**
  String get homeActiveTodaySection;

  /// No description provided for @homeActiveTodayEmpty.
  ///
  /// In en, this message translates to:
  /// **'No activity in the last 24 hours'**
  String get homeActiveTodayEmpty;

  /// No description provided for @homeAllSettledUp.
  ///
  /// In en, this message translates to:
  /// **'All caught up!'**
  String get homeAllSettledUp;

  /// No description provided for @termDetailDeleteTitle.
  ///
  /// In en, this message translates to:
  /// **'Delete Result'**
  String get termDetailDeleteTitle;

  /// No description provided for @termDetailDeleteConfirm.
  ///
  /// In en, this message translates to:
  /// **'Are you sure you want to delete this result? This action cannot be undone.'**
  String get termDetailDeleteConfirm;

  /// No description provided for @termDetailDelete.
  ///
  /// In en, this message translates to:
  /// **'Delete'**
  String get termDetailDelete;

  /// No description provided for @termDetailEditLabel.
  ///
  /// In en, this message translates to:
  /// **'Edit Label'**
  String get termDetailEditLabel;

  /// No description provided for @termDetailEditGrade.
  ///
  /// In en, this message translates to:
  /// **'Edit Grade'**
  String get termDetailEditGrade;

  /// No description provided for @termSettledBadge.
  ///
  /// In en, this message translates to:
  /// **'Settled'**
  String get termSettledBadge;

  /// No description provided for @termOpenBadge.
  ///
  /// In en, this message translates to:
  /// **'Open'**
  String get termOpenBadge;

  /// No description provided for @calculatorLabelHint.
  ///
  /// In en, this message translates to:
  /// **'e.g. Final exam'**
  String get calculatorLabelHint;

  /// No description provided for @studentNotesCount.
  ///
  /// In en, this message translates to:
  /// **'{count, plural, =1{{count} note} other{{count} notes}}'**
  String studentNotesCount(int count);

  /// No description provided for @calculatorNoSubjectsMatch.
  ///
  /// In en, this message translates to:
  /// **'No subjects match \"{query}\"'**
  String calculatorNoSubjectsMatch(String query);

  /// No description provided for @calculatorRemoveSubject.
  ///
  /// In en, this message translates to:
  /// **'Remove'**
  String get calculatorRemoveSubject;

  /// No description provided for @calculatorFailedToSave.
  ///
  /// In en, this message translates to:
  /// **'Failed to save: {error}'**
  String calculatorFailedToSave(String error);

  /// No description provided for @calculatorSubjectsLabel.
  ///
  /// In en, this message translates to:
  /// **'{count, plural, =1{{count} subject} other{{count} subjects}}'**
  String calculatorSubjectsLabel(int count);

  /// No description provided for @calculatorGradeHint.
  ///
  /// In en, this message translates to:
  /// **'e.g. {example}'**
  String calculatorGradeHint(String example);

  /// No description provided for @childrenGradesCount.
  ///
  /// In en, this message translates to:
  /// **'{count, plural, =1{{count} grade} other{{count} grades}}'**
  String childrenGradesCount(int count);

  /// No description provided for @childrenUnsettledCount.
  ///
  /// In en, this message translates to:
  /// **'{count, plural, =0{all settled} =1{1 unsettled} other{{count} unsettled}}'**
  String childrenUnsettledCount(int count);

  /// No description provided for @childrenView.
  ///
  /// In en, this message translates to:
  /// **'View'**
  String get childrenView;

  /// No description provided for @childrenPtsPending.
  ///
  /// In en, this message translates to:
  /// **'{pts} pts pending'**
  String childrenPtsPending(num pts);

  /// No description provided for @rewardsSummarySubtitle.
  ///
  /// In en, this message translates to:
  /// **'{count} grades · {pts} pts total'**
  String rewardsSummarySubtitle(int count, num pts);

  /// No description provided for @subjectFallback.
  ///
  /// In en, this message translates to:
  /// **'Subject'**
  String get subjectFallback;

  /// No description provided for @genericFailedError.
  ///
  /// In en, this message translates to:
  /// **'Error: {error}'**
  String genericFailedError(String error);

  /// No description provided for @errorLoadingConfig.
  ///
  /// In en, this message translates to:
  /// **'Could not load configuration'**
  String get errorLoadingConfig;

  /// No description provided for @forgotPasswordCooldownMessage.
  ///
  /// In en, this message translates to:
  /// **'Please wait {seconds} seconds before requesting another code.'**
  String forgotPasswordCooldownMessage(int seconds);

  /// No description provided for @notesNetPointsLabel.
  ///
  /// In en, this message translates to:
  /// **'Net: {pts} pts'**
  String notesNetPointsLabel(String pts);

  /// No description provided for @childrenInviteCode.
  ///
  /// In en, this message translates to:
  /// **'Code: {code}'**
  String childrenInviteCode(String code);

  /// No description provided for @ptsAbbr.
  ///
  /// In en, this message translates to:
  /// **'pts'**
  String get ptsAbbr;

  /// No description provided for @bonusPtsLabel.
  ///
  /// In en, this message translates to:
  /// **'bonus pts'**
  String get bonusPtsLabel;

  /// No description provided for @totalGradesLabel.
  ///
  /// In en, this message translates to:
  /// **'total grades'**
  String get totalGradesLabel;

  /// No description provided for @classLabel.
  ///
  /// In en, this message translates to:
  /// **'Class'**
  String get classLabel;

  /// No description provided for @genericRequestFailed.
  ///
  /// In en, this message translates to:
  /// **'Request failed'**
  String get genericRequestFailed;

  /// No description provided for @parentFallback.
  ///
  /// In en, this message translates to:
  /// **'Parent'**
  String get parentFallback;

  /// No description provided for @calculatorSchoolYearHint.
  ///
  /// In en, this message translates to:
  /// **'2024/25'**
  String get calculatorSchoolYearHint;

  /// No description provided for @registerDateOfBirthLabel.
  ///
  /// In en, this message translates to:
  /// **'Date of Birth'**
  String get registerDateOfBirthLabel;

  /// No description provided for @registerDateOfBirthHint.
  ///
  /// In en, this message translates to:
  /// **'Select date of birth'**
  String get registerDateOfBirthHint;

  /// No description provided for @registerDateOfBirthRequired.
  ///
  /// In en, this message translates to:
  /// **'Please select your date of birth'**
  String get registerDateOfBirthRequired;

  /// No description provided for @captureClassLevelLabel.
  ///
  /// In en, this message translates to:
  /// **'Class Level'**
  String get captureClassLevelLabel;

  /// No description provided for @captureAnalyzingImage.
  ///
  /// In en, this message translates to:
  /// **'Analyzing image…'**
  String get captureAnalyzingImage;

  /// No description provided for @captureDetectedHint.
  ///
  /// In en, this message translates to:
  /// **'Grade detected — review and confirm'**
  String get captureDetectedHint;

  /// No description provided for @captureReviewGrades.
  ///
  /// In en, this message translates to:
  /// **'Review Detected Grades'**
  String get captureReviewGrades;

  /// No description provided for @captureNGradesDetected.
  ///
  /// In en, this message translates to:
  /// **'{count, plural, =0{No grades detected} =1{1 grade detected} other{{count} grades detected}}'**
  String captureNGradesDetected(int count);

  /// No description provided for @captureAddEntry.
  ///
  /// In en, this message translates to:
  /// **'Add entry'**
  String get captureAddEntry;

  /// No description provided for @captureSaveAll.
  ///
  /// In en, this message translates to:
  /// **'Save {count}'**
  String captureSaveAll(int count);

  /// No description provided for @captureSelectSubject.
  ///
  /// In en, this message translates to:
  /// **'Tap to select'**
  String get captureSelectSubject;

  /// No description provided for @termTypeSemester1.
  ///
  /// In en, this message translates to:
  /// **'Semester 1'**
  String get termTypeSemester1;

  /// No description provided for @termTypeSemester2.
  ///
  /// In en, this message translates to:
  /// **'Semester 2'**
  String get termTypeSemester2;

  /// No description provided for @termTypeTrimester1.
  ///
  /// In en, this message translates to:
  /// **'Trimester 1'**
  String get termTypeTrimester1;

  /// No description provided for @termTypeTrimester2.
  ///
  /// In en, this message translates to:
  /// **'Trimester 2'**
  String get termTypeTrimester2;

  /// No description provided for @termTypeTrimester3.
  ///
  /// In en, this message translates to:
  /// **'Trimester 3'**
  String get termTypeTrimester3;

  /// No description provided for @termTypeAnnual.
  ///
  /// In en, this message translates to:
  /// **'Annual'**
  String get termTypeAnnual;

  /// No description provided for @nameUnknown.
  ///
  /// In en, this message translates to:
  /// **'Unknown'**
  String get nameUnknown;

  /// No description provided for @gradingSystemGermanDefault.
  ///
  /// In en, this message translates to:
  /// **'German 1–6'**
  String get gradingSystemGermanDefault;

  /// No description provided for @loginContinueWithGoogle.
  ///
  /// In en, this message translates to:
  /// **'Continue with Google'**
  String get loginContinueWithGoogle;

  /// No description provided for @loginContinueWithApple.
  ///
  /// In en, this message translates to:
  /// **'Continue with Apple'**
  String get loginContinueWithApple;

  /// No description provided for @googleProfileTitle.
  ///
  /// In en, this message translates to:
  /// **'Complete Your Profile'**
  String get googleProfileTitle;

  /// No description provided for @googleProfileSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Just a few more details to get started.'**
  String get googleProfileSubtitle;

  /// No description provided for @googleProfileRoleRequired.
  ///
  /// In en, this message translates to:
  /// **'Please select your role'**
  String get googleProfileRoleRequired;

  /// No description provided for @registerPasswordHelper.
  ///
  /// In en, this message translates to:
  /// **'Minimum 12 characters'**
  String get registerPasswordHelper;

  /// No description provided for @aboutDescription.
  ///
  /// In en, this message translates to:
  /// **'Bonifatus turns school grades into family rewards. Students earn bonus points for every good grade, parents set the rewards.'**
  String get aboutDescription;

  /// No description provided for @aboutPrivacyPolicy.
  ///
  /// In en, this message translates to:
  /// **'Privacy Policy'**
  String get aboutPrivacyPolicy;

  /// No description provided for @aboutTermsOfService.
  ///
  /// In en, this message translates to:
  /// **'Terms of Service'**
  String get aboutTermsOfService;

  /// No description provided for @settingsSectionConnectedChildren.
  ///
  /// In en, this message translates to:
  /// **'Connected Children'**
  String get settingsSectionConnectedChildren;

  /// No description provided for @settingsChildBirthday.
  ///
  /// In en, this message translates to:
  /// **'Birthday'**
  String get settingsChildBirthday;

  /// No description provided for @settingsChildSchool.
  ///
  /// In en, this message translates to:
  /// **'School'**
  String get settingsChildSchool;

  /// No description provided for @settingsChildNotSpecified.
  ///
  /// In en, this message translates to:
  /// **'Not specified'**
  String get settingsChildNotSpecified;

  /// No description provided for @settingsChildStats.
  ///
  /// In en, this message translates to:
  /// **'{grades} grades · {pts} pts total · {pending} pending'**
  String settingsChildStats(int grades, num pts, num pending);

  /// No description provided for @settleTitle.
  ///
  /// In en, this message translates to:
  /// **'Settle'**
  String get settleTitle;

  /// No description provided for @settleTabPending.
  ///
  /// In en, this message translates to:
  /// **'Pending'**
  String get settleTabPending;

  /// No description provided for @settleTabHistory.
  ///
  /// In en, this message translates to:
  /// **'History'**
  String get settleTabHistory;

  /// No description provided for @settleNoPackages.
  ///
  /// In en, this message translates to:
  /// **'No packages to settle'**
  String get settleNoPackages;

  /// No description provided for @settleLoadError.
  ///
  /// In en, this message translates to:
  /// **'Failed to load settlement packages'**
  String get settleLoadError;

  /// No description provided for @settleRetry.
  ///
  /// In en, this message translates to:
  /// **'Retry'**
  String get settleRetry;

  /// No description provided for @settleFilterAll.
  ///
  /// In en, this message translates to:
  /// **'All'**
  String get settleFilterAll;

  /// No description provided for @settleFilterReportCards.
  ///
  /// In en, this message translates to:
  /// **'Report Cards'**
  String get settleFilterReportCards;

  /// No description provided for @settleFilterPeriods.
  ///
  /// In en, this message translates to:
  /// **'Grade Periods'**
  String get settleFilterPeriods;

  /// No description provided for @settleReportCardBadge.
  ///
  /// In en, this message translates to:
  /// **'Report Card'**
  String get settleReportCardBadge;

  /// No description provided for @settleGradePeriodBadge.
  ///
  /// In en, this message translates to:
  /// **'Grade Period'**
  String get settleGradePeriodBadge;

  /// No description provided for @settleOngoingBadge.
  ///
  /// In en, this message translates to:
  /// **'Ongoing'**
  String get settleOngoingBadge;

  /// No description provided for @settlePackageItems.
  ///
  /// In en, this message translates to:
  /// **'{count, plural, =1{1 item} other{{count} items}}'**
  String settlePackageItems(int count);

  /// No description provided for @settlePackageButton.
  ///
  /// In en, this message translates to:
  /// **'Settle Package'**
  String get settlePackageButton;

  /// No description provided for @settleConfirmTitle.
  ///
  /// In en, this message translates to:
  /// **'Confirm Settlement'**
  String get settleConfirmTitle;

  /// No description provided for @settleConfirmBody.
  ///
  /// In en, this message translates to:
  /// **'Transfer {pts} pts to {childName}'**
  String settleConfirmBody(num pts, String childName);

  /// No description provided for @settleConfirmButton.
  ///
  /// In en, this message translates to:
  /// **'Confirm'**
  String get settleConfirmButton;

  /// No description provided for @settleSuccess.
  ///
  /// In en, this message translates to:
  /// **'Package settled!'**
  String get settleSuccess;

  /// No description provided for @settlePeriodLabel.
  ///
  /// In en, this message translates to:
  /// **'Grade Period Grouping'**
  String get settlePeriodLabel;

  /// No description provided for @settlePeriodWeekly.
  ///
  /// In en, this message translates to:
  /// **'Weekly'**
  String get settlePeriodWeekly;

  /// No description provided for @settlePeriodMonthly.
  ///
  /// In en, this message translates to:
  /// **'Monthly'**
  String get settlePeriodMonthly;

  /// No description provided for @settlePeriodQuarterly.
  ///
  /// In en, this message translates to:
  /// **'Quarterly'**
  String get settlePeriodQuarterly;

  /// No description provided for @settleSchoolYear.
  ///
  /// In en, this message translates to:
  /// **'School year {year}'**
  String settleSchoolYear(String year);

  /// No description provided for @settleClassLevel.
  ///
  /// In en, this message translates to:
  /// **'Class {level}'**
  String settleClassLevel(int level);

  /// No description provided for @termDetailEditFull.
  ///
  /// In en, this message translates to:
  /// **'Edit Report'**
  String get termDetailEditFull;

  /// No description provided for @insightsGradeTrend.
  ///
  /// In en, this message translates to:
  /// **'Grade Trend'**
  String get insightsGradeTrend;

  /// No description provided for @insightsGradeTrendSubtitle.
  ///
  /// In en, this message translates to:
  /// **'Term averages over time'**
  String get insightsGradeTrendSubtitle;

  /// No description provided for @insightsNoTermResults.
  ///
  /// In en, this message translates to:
  /// **'No calculator results yet'**
  String get insightsNoTermResults;

  /// No description provided for @insightsSubjectRankings.
  ///
  /// In en, this message translates to:
  /// **'Subject Rankings'**
  String get insightsSubjectRankings;

  /// No description provided for @insightsBestSubject.
  ///
  /// In en, this message translates to:
  /// **'Best Subject'**
  String get insightsBestSubject;

  /// No description provided for @insightsWorstSubject.
  ///
  /// In en, this message translates to:
  /// **'Needs Most Work'**
  String get insightsWorstSubject;

  /// No description provided for @insightsStreak.
  ///
  /// In en, this message translates to:
  /// **'Active Streak'**
  String get insightsStreak;

  /// No description provided for @insightsStreakWeeks.
  ///
  /// In en, this message translates to:
  /// **'{count}w'**
  String insightsStreakWeeks(int count);

  /// No description provided for @insightsBestGrade.
  ///
  /// In en, this message translates to:
  /// **'Best Grade'**
  String get insightsBestGrade;

  /// No description provided for @insightsWorstGrade.
  ///
  /// In en, this message translates to:
  /// **'Lowest Grade'**
  String get insightsWorstGrade;

  /// No description provided for @insightsNoStreak.
  ///
  /// In en, this message translates to:
  /// **'Start your streak!'**
  String get insightsNoStreak;

  /// No description provided for @homeChildPts.
  ///
  /// In en, this message translates to:
  /// **'{pts} pts'**
  String homeChildPts(num pts);

  /// No description provided for @homeChildGrades.
  ///
  /// In en, this message translates to:
  /// **'{count, plural, =1{1 grade} other{{count} grades}}'**
  String homeChildGrades(int count);

  /// No description provided for @settingsSectionSchool.
  ///
  /// In en, this message translates to:
  /// **'School Information'**
  String get settingsSectionSchool;

  /// No description provided for @settingsSchoolInfo.
  ///
  /// In en, this message translates to:
  /// **'School & Grading System'**
  String get settingsSchoolInfo;

  /// No description provided for @settingsSchoolInfoDesc.
  ///
  /// In en, this message translates to:
  /// **'Configure your school details for accurate bonus calculations'**
  String get settingsSchoolInfoDesc;

  /// No description provided for @profileSchoolTown.
  ///
  /// In en, this message translates to:
  /// **'School Town / City'**
  String get profileSchoolTown;

  /// No description provided for @profileSchoolTownPlaceholder.
  ///
  /// In en, this message translates to:
  /// **'e.g. Munich'**
  String get profileSchoolTownPlaceholder;

  /// No description provided for @profileSchoolName.
  ///
  /// In en, this message translates to:
  /// **'School Name'**
  String get profileSchoolName;

  /// No description provided for @profileSchoolNamePlaceholder.
  ///
  /// In en, this message translates to:
  /// **'e.g. Maximilians-Gymnasium'**
  String get profileSchoolNamePlaceholder;

  /// No description provided for @profileSemesterSystem.
  ///
  /// In en, this message translates to:
  /// **'Semester System'**
  String get profileSemesterSystem;

  /// No description provided for @profileSemesterCount2.
  ///
  /// In en, this message translates to:
  /// **'2 semesters per year'**
  String get profileSemesterCount2;

  /// No description provided for @profileSemesterCount3.
  ///
  /// In en, this message translates to:
  /// **'3 trimesters per year'**
  String get profileSemesterCount3;

  /// No description provided for @profileSemesterCount4.
  ///
  /// In en, this message translates to:
  /// **'4 quarters per year'**
  String get profileSemesterCount4;

  /// No description provided for @profileProgramLength.
  ///
  /// In en, this message translates to:
  /// **'School Program Length'**
  String get profileProgramLength;

  /// No description provided for @profileProgramLengthYears.
  ///
  /// In en, this message translates to:
  /// **'years'**
  String get profileProgramLengthYears;

  /// No description provided for @profileProgramLengthDefault.
  ///
  /// In en, this message translates to:
  /// **'standard'**
  String get profileProgramLengthDefault;

  /// No description provided for @profileProgramLengthHint.
  ///
  /// In en, this message translates to:
  /// **'Used to fairly calculate bonus points across different school programs (e.g. G8 vs G9)'**
  String get profileProgramLengthHint;

  /// No description provided for @profileSaved.
  ///
  /// In en, this message translates to:
  /// **'Profile saved'**
  String get profileSaved;

  /// No description provided for @insightsPeriodMonth.
  ///
  /// In en, this message translates to:
  /// **'1 Month'**
  String get insightsPeriodMonth;

  /// No description provided for @insightsPeriod3Months.
  ///
  /// In en, this message translates to:
  /// **'3 Months'**
  String get insightsPeriod3Months;

  /// No description provided for @insightsPeriodYear.
  ///
  /// In en, this message translates to:
  /// **'1 Year'**
  String get insightsPeriodYear;

  /// No description provided for @insightsPeriodAll.
  ///
  /// In en, this message translates to:
  /// **'All Time'**
  String get insightsPeriodAll;

  /// No description provided for @filterAll.
  ///
  /// In en, this message translates to:
  /// **'All'**
  String get filterAll;

  /// No description provided for @filterNotes.
  ///
  /// In en, this message translates to:
  /// **'Notes'**
  String get filterNotes;

  /// No description provided for @filterTestReports.
  ///
  /// In en, this message translates to:
  /// **'Test Reports'**
  String get filterTestReports;

  /// No description provided for @filterSettled.
  ///
  /// In en, this message translates to:
  /// **'Settled'**
  String get filterSettled;

  /// No description provided for @filterUnsettled.
  ///
  /// In en, this message translates to:
  /// **'Unsettled'**
  String get filterUnsettled;

  /// No description provided for @filterGradeType.
  ///
  /// In en, this message translates to:
  /// **'Grade type'**
  String get filterGradeType;

  /// No description provided for @filterStatusLabel.
  ///
  /// In en, this message translates to:
  /// **'Status'**
  String get filterStatusLabel;

  /// No description provided for @profileCompleteBanner.
  ///
  /// In en, this message translates to:
  /// **'Set up your profile'**
  String get profileCompleteBanner;

  /// No description provided for @profileCompleteBannerBody.
  ///
  /// In en, this message translates to:
  /// **'Add your school and grading system for better tracking and pre-filled reports.'**
  String get profileCompleteBannerBody;

  /// No description provided for @profileCompleteAction.
  ///
  /// In en, this message translates to:
  /// **'Go to Settings'**
  String get profileCompleteAction;

  /// No description provided for @settingsGradingSystem.
  ///
  /// In en, this message translates to:
  /// **'Grading System'**
  String get settingsGradingSystem;

  /// No description provided for @settingsGradingSystemHint.
  ///
  /// In en, this message translates to:
  /// **'Sets the default for your grade calculator and reports.'**
  String get settingsGradingSystemHint;

  /// No description provided for @registerTermsHint.
  ///
  /// In en, this message translates to:
  /// **'By creating an account you agree to our Terms of Service.'**
  String get registerTermsHint;

  /// No description provided for @profileSetupCount.
  ///
  /// In en, this message translates to:
  /// **'{completed} of {total} complete'**
  String profileSetupCount(int completed, int total);

  /// No description provided for @profileSetupItemName.
  ///
  /// In en, this message translates to:
  /// **'Your name'**
  String get profileSetupItemName;

  /// No description provided for @profileSetupItemBirthday.
  ///
  /// In en, this message translates to:
  /// **'Birthday'**
  String get profileSetupItemBirthday;

  /// No description provided for @profileSetupItemSchool.
  ///
  /// In en, this message translates to:
  /// **'School'**
  String get profileSetupItemSchool;

  /// No description provided for @profileSetupItemGrading.
  ///
  /// In en, this message translates to:
  /// **'Grading system'**
  String get profileSetupItemGrading;

  /// No description provided for @parentNamePromptTitle.
  ///
  /// In en, this message translates to:
  /// **'Add your name'**
  String get parentNamePromptTitle;

  /// No description provided for @parentNamePromptBody.
  ///
  /// In en, this message translates to:
  /// **'So your children can find you'**
  String get parentNamePromptBody;

  /// No description provided for @settingsValueNotSet.
  ///
  /// In en, this message translates to:
  /// **'Not set'**
  String get settingsValueNotSet;

  /// No description provided for @settingsBirthdayLabel.
  ///
  /// In en, this message translates to:
  /// **'Birthday'**
  String get settingsBirthdayLabel;

  /// No description provided for @settingsSendFeedback.
  ///
  /// In en, this message translates to:
  /// **'Send feedback'**
  String get settingsSendFeedback;

  /// No description provided for @feedbackTitle.
  ///
  /// In en, this message translates to:
  /// **'Rate Bonifatus'**
  String get feedbackTitle;

  /// No description provided for @feedbackSubtitle.
  ///
  /// In en, this message translates to:
  /// **'How do you like Bonifatus? Your rating goes straight to our team.'**
  String get feedbackSubtitle;

  /// No description provided for @feedbackCommentHint.
  ///
  /// In en, this message translates to:
  /// **'What could we do better? (optional)'**
  String get feedbackCommentHint;

  /// No description provided for @feedbackSend.
  ///
  /// In en, this message translates to:
  /// **'Send'**
  String get feedbackSend;

  /// No description provided for @feedbackThanks.
  ///
  /// In en, this message translates to:
  /// **'Thank you for your feedback!'**
  String get feedbackThanks;

  /// No description provided for @feedbackError.
  ///
  /// In en, this message translates to:
  /// **'Your feedback could not be sent. Please try again.'**
  String get feedbackError;

  /// No description provided for @feedbackSelectRating.
  ///
  /// In en, this message translates to:
  /// **'Please choose a rating first.'**
  String get feedbackSelectRating;

  /// No description provided for @feedbackStarLabel.
  ///
  /// In en, this message translates to:
  /// **'{count} of 5 stars'**
  String feedbackStarLabel(int count);

  /// No description provided for @parentalGateTitle.
  ///
  /// In en, this message translates to:
  /// **'For parents'**
  String get parentalGateTitle;

  /// No description provided for @parentalGateQuestion.
  ///
  /// In en, this message translates to:
  /// **'Please solve this to continue: {a} × {b} = ?'**
  String parentalGateQuestion(int a, int b);

  /// No description provided for @parentalGateAnswerHint.
  ///
  /// In en, this message translates to:
  /// **'Answer'**
  String get parentalGateAnswerHint;

  /// No description provided for @parentalGateWrong.
  ///
  /// In en, this message translates to:
  /// **'That is not right. Please ask a parent.'**
  String get parentalGateWrong;

  /// No description provided for @parentalGateContinue.
  ///
  /// In en, this message translates to:
  /// **'Continue'**
  String get parentalGateContinue;

  /// No description provided for @scanRatingQuestion.
  ///
  /// In en, this message translates to:
  /// **'How well were the grades recognised?'**
  String get scanRatingQuestion;

  /// No description provided for @scanRatingThanks.
  ///
  /// In en, this message translates to:
  /// **'Thanks for rating!'**
  String get scanRatingThanks;

  /// No description provided for @loginInvalidCredentials.
  ///
  /// In en, this message translates to:
  /// **'Email or password is incorrect.'**
  String get loginInvalidCredentials;

  /// No description provided for @loginTooManyAttempts.
  ///
  /// In en, this message translates to:
  /// **'Too many sign-in attempts. Please wait 15 minutes and try again.'**
  String get loginTooManyAttempts;

  /// No description provided for @loginEmailNotVerified.
  ///
  /// In en, this message translates to:
  /// **'Please confirm your email address first, using the code we emailed you.'**
  String get loginEmailNotVerified;

  /// No description provided for @loginNetworkError.
  ///
  /// In en, this message translates to:
  /// **'Couldn\'t reach Bonifatus. Check your internet connection and try again.'**
  String get loginNetworkError;

  /// No description provided for @loginServerError.
  ///
  /// In en, this message translates to:
  /// **'Something went wrong on our side. Please try again in a moment.'**
  String get loginServerError;

  /// No description provided for @verifyEmailInvalidCode.
  ///
  /// In en, this message translates to:
  /// **'Invalid or expired code. Check the code and try again.'**
  String get verifyEmailInvalidCode;

  /// No description provided for @getStartedTitle.
  ///
  /// In en, this message translates to:
  /// **'Let\'s earn your first reward 🎯'**
  String get getStartedTitle;

  /// No description provided for @getStartedBody.
  ///
  /// In en, this message translates to:
  /// **'Two steps and Bonifatus starts counting your grades:'**
  String get getStartedBody;

  /// No description provided for @getStartedAddGrade.
  ///
  /// In en, this message translates to:
  /// **'Add your first grade'**
  String get getStartedAddGrade;

  /// No description provided for @getStartedAddGradeHint.
  ///
  /// In en, this message translates to:
  /// **'Snap a test or enter a grade — takes 10 seconds.'**
  String get getStartedAddGradeHint;

  /// No description provided for @getStartedConnectParent.
  ///
  /// In en, this message translates to:
  /// **'Connect a parent'**
  String get getStartedConnectParent;

  /// No description provided for @getStartedConnectParentHint.
  ///
  /// In en, this message translates to:
  /// **'Your parent installs Bonifatus and shows you a QR code — scan it in Settings.'**
  String get getStartedConnectParentHint;

  /// Button on the email-confirmation screen that requests a fresh 6-digit code
  ///
  /// In en, this message translates to:
  /// **'Send a new code'**
  String get verifyEmailSendNewCode;

  /// Shown after a fresh confirmation code was requested
  ///
  /// In en, this message translates to:
  /// **'A new code is on its way. Check your inbox and spam folder.'**
  String get verifyEmailCodeSent;

  /// Divider between the Google/Apple buttons and the email + password form
  ///
  /// In en, this message translates to:
  /// **'or with email'**
  String get loginOrWithEmail;

  /// Google sign-in failed for a reason other than the user cancelling
  ///
  /// In en, this message translates to:
  /// **'Google sign-in didn\'t work. Please try again.'**
  String get loginGoogleFailed;

  /// Sign in with Apple failed for a reason other than the user cancelling
  ///
  /// In en, this message translates to:
  /// **'Apple sign-in didn\'t work. Please try again.'**
  String get loginAppleFailed;

  /// First of three next steps after a rejected email + password (Android)
  ///
  /// In en, this message translates to:
  /// **'Signed up with Google? Use the Google button above.'**
  String get loginHelpUseGoogle;

  /// First of three next steps after a rejected email + password (iOS)
  ///
  /// In en, this message translates to:
  /// **'Signed up with Google or Apple? Use that button above.'**
  String get loginHelpUseGoogleOrApple;

  /// Second next step after a rejected email + password; opens sign-up
  ///
  /// In en, this message translates to:
  /// **'No account yet? Create one'**
  String get loginHelpCreateAccount;

  /// Third next step after a rejected email + password; opens password reset
  ///
  /// In en, this message translates to:
  /// **'Forgot your password? Reset it'**
  String get loginHelpResetPassword;

  /// Parent home, no child linked yet: title of the invite card
  ///
  /// In en, this message translates to:
  /// **'Connect your child'**
  String get inviteCardTitle;

  /// Parent home, no child linked yet: why to invite
  ///
  /// In en, this message translates to:
  /// **'Your child enters grades in their own app and you see them here. Send an invite – it takes a minute.'**
  String get inviteCardBody;

  /// Parent home: opens the invite QR / share dialog
  ///
  /// In en, this message translates to:
  /// **'Invite my child'**
  String get inviteCardButton;

  /// Invite dialog: under the title, above the QR code
  ///
  /// In en, this message translates to:
  /// **'Let your child scan this code in their app, or send the link.'**
  String get inviteDialogHint;

  /// Invite dialog: opens the system share sheet with the invite link
  ///
  /// In en, this message translates to:
  /// **'Send invite'**
  String get inviteShareButton;

  /// Invite dialog: copies the invite link
  ///
  /// In en, this message translates to:
  /// **'Copy link'**
  String get inviteCopyLink;

  /// SnackBar after the invite link was copied
  ///
  /// In en, this message translates to:
  /// **'Link copied'**
  String get inviteLinkCopied;

  /// Subject line when the invite is shared by email
  ///
  /// In en, this message translates to:
  /// **'Bonifatus invite'**
  String get inviteShareSubject;

  /// Text sent to the child; url = invite link, code = 10-character code shown as ABCDE-FGHJK
  ///
  /// In en, this message translates to:
  /// **'Join me on Bonifatus! Open {url} or enter the code {code} in the Bonifatus app. The code works once and is valid for 7 days.'**
  String inviteShareMessage(String url, String code);

  /// Invite dialog: under the code; date = expiry date and time
  ///
  /// In en, this message translates to:
  /// **'Works once · valid until {date}'**
  String inviteValidUntil(String date);

  /// Invite dialog: cancels the shown code so it stops working
  ///
  /// In en, this message translates to:
  /// **'Revoke code'**
  String get inviteRevoke;

  /// Invite dialog after revoking
  ///
  /// In en, this message translates to:
  /// **'Code revoked. The old code and link no longer work.'**
  String get inviteRevoked;

  /// Invite dialog: revoking failed
  ///
  /// In en, this message translates to:
  /// **'The code could not be revoked. Please try again.'**
  String get inviteRevokeFailed;

  /// Invite dialog after revoking: creates a new code
  ///
  /// In en, this message translates to:
  /// **'Create new code'**
  String get inviteNewCode;

  /// Child settings: opens the sheet to type the parent invite code
  ///
  /// In en, this message translates to:
  /// **'Enter code'**
  String get settingsEnterInviteCode;

  /// Title of the sheet where the child types the invite code
  ///
  /// In en, this message translates to:
  /// **'Enter your parent’s code'**
  String get settingsEnterInviteCodeTitle;

  /// Under the title of the enter-code sheet
  ///
  /// In en, this message translates to:
  /// **'Type the code from your parent’s invite, for example ABCDE-12345.'**
  String get settingsEnterInviteCodeHint;

  /// Label of the invite code text field
  ///
  /// In en, this message translates to:
  /// **'Invite code'**
  String get settingsInviteCodeLabel;

  /// Validation: the typed code is not 10 valid characters
  ///
  /// In en, this message translates to:
  /// **'The code has 10 letters and numbers.'**
  String get settingsInviteCodeIncomplete;

  /// Enter-code sheet: submits the code
  ///
  /// In en, this message translates to:
  /// **'Connect'**
  String get settingsConnectButton;

  /// Redeem failed: code does not exist
  ///
  /// In en, this message translates to:
  /// **'This code doesn’t exist. Check it and try again.'**
  String get redeemErrorInvalid;

  /// Redeem failed: code already used
  ///
  /// In en, this message translates to:
  /// **'This code was already used. Ask your parent for a new one.'**
  String get redeemErrorUsed;

  /// Redeem failed: parent revoked the code
  ///
  /// In en, this message translates to:
  /// **'Your parent cancelled this code. Ask for a new one.'**
  String get redeemErrorRevoked;

  /// Redeem failed: code older than 7 days
  ///
  /// In en, this message translates to:
  /// **'This code has expired. Ask your parent for a new one.'**
  String get redeemErrorExpired;

  /// Redeem refused after too many wrong codes; minutes until the next try
  ///
  /// In en, this message translates to:
  /// **'Too many wrong codes. Please try again in {minutes} min.'**
  String redeemErrorRateLimited(int minutes);

  /// Redeem refused: another attempt is still running
  ///
  /// In en, this message translates to:
  /// **'Please try again in a moment.'**
  String get redeemErrorBusy;

  /// Redeem failed: network or server error
  ///
  /// In en, this message translates to:
  /// **'Couldn’t connect. Check your internet connection and try again.'**
  String get redeemErrorGeneric;

  /// No description provided for @settingsDeleteAccountEmailLabel.
  ///
  /// In en, this message translates to:
  /// **'Your e-mail address'**
  String get settingsDeleteAccountEmailLabel;

  /// No description provided for @settingsDeleteAccountEmailHint.
  ///
  /// In en, this message translates to:
  /// **'You sign in with Google or Apple. Type your e-mail address to confirm.'**
  String get settingsDeleteAccountEmailHint;

  /// No description provided for @settingsDeleteAccountWrongPassword.
  ///
  /// In en, this message translates to:
  /// **'Incorrect password.'**
  String get settingsDeleteAccountWrongPassword;

  /// No description provided for @settingsDeleteAccountEmailMismatch.
  ///
  /// In en, this message translates to:
  /// **'The e-mail address does not match this account.'**
  String get settingsDeleteAccountEmailMismatch;

  /// No description provided for @settingsDeleteAccountError.
  ///
  /// In en, this message translates to:
  /// **'Your account could not be deleted. Please try again.'**
  String get settingsDeleteAccountError;

  /// No description provided for @trialHomeTitle.
  ///
  /// In en, this message translates to:
  /// **'Welcome to Bonifatus'**
  String get trialHomeTitle;

  /// No description provided for @trialCardTitle.
  ///
  /// In en, this message translates to:
  /// **'Trying it out without an account'**
  String get trialCardTitle;

  /// No description provided for @trialCardBody.
  ///
  /// In en, this message translates to:
  /// **'Your grades are saved on this phone only. With a free account they are backed up and you can connect your family.'**
  String get trialCardBody;

  /// No description provided for @trialCreateAccount.
  ///
  /// In en, this message translates to:
  /// **'Create free account'**
  String get trialCreateAccount;

  /// No description provided for @trialSignIn.
  ///
  /// In en, this message translates to:
  /// **'I already have an account'**
  String get trialSignIn;

  /// No description provided for @trialContinueWithout.
  ///
  /// In en, this message translates to:
  /// **'Continue without an account'**
  String get trialContinueWithout;

  /// No description provided for @trialSavedOnDevice.
  ///
  /// In en, this message translates to:
  /// **'Saved on this phone. Create an account to keep it safe and share it with your family.'**
  String get trialSavedOnDevice;

  /// No description provided for @trialConnectNeedsAccount.
  ///
  /// In en, this message translates to:
  /// **'Connecting with your parents needs a free account – with Google it takes a few seconds.'**
  String get trialConnectNeedsAccount;

  /// No description provided for @getStartedEnterReportCard.
  ///
  /// In en, this message translates to:
  /// **'Enter report card'**
  String get getStartedEnterReportCard;

  /// No description provided for @trialMovedToAccount.
  ///
  /// In en, this message translates to:
  /// **'{count, plural, =1{1 entry from this phone was added to your account.} other{{count} entries from this phone were added to your account.}}'**
  String trialMovedToAccount(int count);
}

class _AppLocalizationsDelegate
    extends LocalizationsDelegate<AppLocalizations> {
  const _AppLocalizationsDelegate();

  @override
  Future<AppLocalizations> load(Locale locale) {
    return SynchronousFuture<AppLocalizations>(lookupAppLocalizations(locale));
  }

  @override
  bool isSupported(Locale locale) => <String>[
    'de',
    'en',
    'es',
    'fr',
    'it',
    'ru',
  ].contains(locale.languageCode);

  @override
  bool shouldReload(_AppLocalizationsDelegate old) => false;
}

AppLocalizations lookupAppLocalizations(Locale locale) {
  // Lookup logic when only language code is specified.
  switch (locale.languageCode) {
    case 'de':
      return AppLocalizationsDe();
    case 'en':
      return AppLocalizationsEn();
    case 'es':
      return AppLocalizationsEs();
    case 'fr':
      return AppLocalizationsFr();
    case 'it':
      return AppLocalizationsIt();
    case 'ru':
      return AppLocalizationsRu();
  }

  throw FlutterError(
    'AppLocalizations.delegate failed to load unsupported locale "$locale". This is likely '
    'an issue with the localizations generation tool. Please file an issue '
    'on GitHub with a reproducible sample app and the gen-l10n configuration '
    'that was used.',
  );
}
