// ignore: unused_import
import 'package:intl/intl.dart' as intl;
import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for German (`de`).
class AppLocalizationsDe extends AppLocalizations {
  AppLocalizationsDe([String locale = 'de']) : super(locale);

  @override
  String get appName => 'Bonifatus';

  @override
  String get loginWelcomeBack => 'Willkommen zurück';

  @override
  String get loginSignInSubtitle => 'In dein Konto einloggen';

  @override
  String get loginEmailLabel => 'E-Mail';

  @override
  String get loginEmailValidator => 'Gib eine gültige E-Mail-Adresse ein';

  @override
  String get loginPasswordLabel => 'Passwort';

  @override
  String get loginPasswordValidator => 'Gib dein Passwort ein';

  @override
  String get loginForgotPassword => 'Passwort vergessen?';

  @override
  String get loginSignInButton => 'Anmelden';

  @override
  String get loginBiometricButton => 'Mit Biometrie anmelden';

  @override
  String get loginNoAccountPrompt => 'Noch kein Konto? ';

  @override
  String get loginSignUpLink => 'Registrieren';

  @override
  String get registerStep1Title => 'Wie heißt du?';

  @override
  String get registerStep1Subtitle => 'So wirst du anderen angezeigt.';

  @override
  String get registerFullNameLabel => 'Vollständiger Name';

  @override
  String get registerContinueButton => 'Weiter';

  @override
  String get registerStep2Title => 'Ich bin...';

  @override
  String get registerStep2Subtitle =>
      'Wähle deine Rolle für das richtige Erlebnis.';

  @override
  String get registerRoleStudentTitle => 'Schüler';

  @override
  String get registerRoleStudentSubtitle =>
      'Meine Noten verfolgen und Belohnungen verdienen';

  @override
  String get registerRoleParentTitle => 'Elternteil';

  @override
  String get registerRoleParentSubtitle =>
      'Belohnungen setzen und Fortschritt des Kindes beobachten';

  @override
  String get registerStep3Title => 'Konto erstellen';

  @override
  String get registerStep3Subtitle => 'Fast geschafft!';

  @override
  String get registerEmailLabel => 'E-Mail';

  @override
  String get registerPasswordLabel => 'Passwort';

  @override
  String get registerConfirmPasswordLabel => 'Passwort bestätigen';

  @override
  String get registerCreateAccountButton => 'Konto erstellen';

  @override
  String get registerAlreadyHaveAccount => 'Bereits ein Konto? ';

  @override
  String get registerSignInLink => 'Anmelden';

  @override
  String get registerPasswordsDoNotMatch => 'Passwörter stimmen nicht überein';

  @override
  String get registerPasswordTooShort =>
      'Passwort muss mindestens 12 Zeichen haben';

  @override
  String get registerFailed =>
      'Registrierung fehlgeschlagen. Bitte erneut versuchen.';

  @override
  String get forgotPasswordAppBarTitle => 'Passwort zurücksetzen';

  @override
  String get forgotPasswordStep1Title => 'Passwort vergessen?';

  @override
  String get forgotPasswordStep1Subtitle =>
      'Gib deine E-Mail ein und wir schicken dir einen Reset-Code.';

  @override
  String get forgotPasswordEmailLabel => 'E-Mail';

  @override
  String get forgotPasswordSendCodeButton => 'Reset-Code senden';

  @override
  String get forgotPasswordStep2Title => 'Prüfe deine E-Mails';

  @override
  String forgotPasswordStep2Subtitle(String email) {
    return 'Gib den Code ein, den wir an $email gesendet haben.';
  }

  @override
  String get forgotPasswordResetCodeLabel => 'Reset-Code';

  @override
  String get forgotPasswordNewPasswordLabel => 'Neues Passwort';

  @override
  String get forgotPasswordResetButton => 'Passwort zurücksetzen';

  @override
  String get forgotPasswordResendCode => 'Code erneut senden';

  @override
  String get forgotPasswordUpdatedSnackbar =>
      'Passwort aktualisiert! Melde dich mit deinem neuen Passwort an.';

  @override
  String get verifyEmailAppBarTitle => 'E-Mail bestätigen';

  @override
  String get verifyEmailTitle => 'Prüfe deine E-Mails';

  @override
  String verifyEmailSubtitle(String email) {
    return 'Gib den 6-stelligen Code ein, der an\n$email gesendet wurde';
  }

  @override
  String get verifyEmailButton => 'Bestätigen';

  @override
  String get verifyEmailFailed =>
      'Bestätigung fehlgeschlagen. Bitte erneut versuchen.';

  @override
  String get onboardingSkip => 'Überspringen';

  @override
  String get onboardingNext => 'Weiter';

  @override
  String get onboardingGetStarted => 'Loslegen';

  @override
  String get onboardingNoAccountPrompt => 'Noch kein Konto? ';

  @override
  String get onboardingSignUpLink => 'Registrieren';

  @override
  String get onboardingPage1Title => 'Noten in\nBelohnungen umwandeln';

  @override
  String get onboardingPage1Body =>
      'Schüler verdienen Bonuspunkte für gute Noten. Eltern setzen die Belohnungen. Alle gewinnen.';

  @override
  String get onboardingPage2Title => 'Note fotografieren,\nsofort verdienen';

  @override
  String get onboardingPage2Body =>
      'Fotografiere jede benotete Schularbeit. Die App liest das Fach und die Note automatisch.';

  @override
  String get onboardingPage3Title => 'Fortschritt\ngemeinsam verfolgen';

  @override
  String get onboardingPage3Body =>
      'Eltern und Schüler sehen dieselben Erkenntnisse — Noten, Boni und Trends im Laufe der Zeit.';

  @override
  String get settingsTitle => 'Einstellungen';

  @override
  String get settingsSectionPreferences => 'Voreinstellungen';

  @override
  String get settingsSectionAccount => 'Konto';

  @override
  String get settingsSectionConnectedParents => 'Verbundene Eltern';

  @override
  String get settingsSectionApp => 'App';

  @override
  String get settingsAppearanceLabel => 'Erscheinungsbild';

  @override
  String get settingsThemeSystem => 'System';

  @override
  String get settingsThemeLight => 'Hell';

  @override
  String get settingsThemeDark => 'Dunkel';

  @override
  String get settingsLanguageLabel => 'Sprache';

  @override
  String get settingsLanguageAuto => 'Auto';

  @override
  String get settingsLanguageAutoSystem => 'Auto (System)';

  @override
  String get settingsEditProfile => 'Profil bearbeiten';

  @override
  String get settingsChangePassword => 'Passwort ändern';

  @override
  String get settingsChangeEmail => 'E-Mail ändern';

  @override
  String get settingsBiometricLogin => 'Biometrische Anmeldung';

  @override
  String get settingsBiometricVerifyFailed =>
      'Biometrie-Verifizierung fehlgeschlagen. Bitte erneut versuchen.';

  @override
  String get settingsDeleteAccount => 'Konto löschen';

  @override
  String get settingsDeleteAccountDialogTitle => 'Konto löschen';

  @override
  String get settingsDeleteAccountDialogContent =>
      'Damit wird dein Konto und alle Daten dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.';

  @override
  String get settingsDeleteAccountConfirm => 'Konto löschen';

  @override
  String get settingsCancel => 'Abbrechen';

  @override
  String get settingsAbout => 'Über';

  @override
  String get settingsRateApp => 'Bonifatus bewerten';

  @override
  String get settingsLogOut => 'Abmelden';

  @override
  String get settingsNoParentsConnected => 'Keine Eltern verbunden';

  @override
  String get settingsScanQr => 'QR scannen';

  @override
  String get settingsAddAnotherParent => 'Weiteres Elternteil hinzufügen';

  @override
  String get settingsScanParentQrTitle => 'Eltern-QR-Code scannen';

  @override
  String get settingsScanQrInstructions =>
      'Richte die Kamera auf den QR-Code auf dem Elterngerät';

  @override
  String settingsConnectedSince(String date) {
    return 'Verbunden am $date';
  }

  @override
  String get settingsRemoveConnection => 'Verbindung trennen';

  @override
  String get settingsRemoveConnectionTitle => 'Verbindung trennen';

  @override
  String get settingsRemoveConnectionContent =>
      'Möchten Sie diese Elternverbindung wirklich entfernen? Dies kann nicht rückgängig gemacht werden.';

  @override
  String get settingsRemoveConnectionSuccess => 'Verbindung entfernt';

  @override
  String get settingsRemoveConnectionFailed =>
      'Verbindung konnte nicht entfernt werden';

  @override
  String get settingsParentConnected => 'Elternteil verbunden!';

  @override
  String get settingsEditProfileTitle => 'Profil bearbeiten';

  @override
  String get settingsFullName => 'Vollständiger Name';

  @override
  String get settingsNameCannotBeEmpty => 'Name darf nicht leer sein';

  @override
  String get settingsProfileUpdated => 'Profil aktualisiert';

  @override
  String get settingsChangePasswordTitle => 'Passwort ändern';

  @override
  String get settingsCurrentPassword => 'Aktuelles Passwort';

  @override
  String get settingsEnterCurrentPassword => 'Aktuelles Passwort eingeben';

  @override
  String get settingsNewPassword => 'Neues Passwort';

  @override
  String get settingsConfirmPassword => 'Passwort bestätigen';

  @override
  String get settingsEnterPassword => 'Passwort eingeben';

  @override
  String get settingsMin12Chars => 'Mindestens 12 Zeichen';

  @override
  String get settingsPasswordsDoNotMatch => 'Passwörter stimmen nicht überein';

  @override
  String get settingsPasswordChanged => 'Passwort geändert';

  @override
  String get settingsChangeEmailTitle => 'E-Mail ändern';

  @override
  String get settingsNewEmailAddress => 'Neue E-Mail-Adresse';

  @override
  String get settingsEnterEmail => 'E-Mail eingeben';

  @override
  String get settingsEnterValidEmail => 'Gültige E-Mail eingeben';

  @override
  String get settingsSendVerificationCode => 'Bestätigungscode senden';

  @override
  String get settingsSending => 'Wird gesendet…';

  @override
  String settingsCodeSentTo(String email) {
    return 'Wir haben einen 6-stelligen Code an $email gesendet.';
  }

  @override
  String get settingsVerificationCode => 'Bestätigungscode';

  @override
  String get settingsEnter6DigitCode => '6-stelligen Code eingeben';

  @override
  String get settingsEmailUpdated => 'E-Mail aktualisiert';

  @override
  String get settingsInvalidCode =>
      'Ungültiger oder abgelaufener Code. Bitte erneut versuchen.';

  @override
  String get settingsSave => 'Speichern';

  @override
  String settingsDeleteAccountFailed(String error) {
    return 'Konto löschen fehlgeschlagen: $error';
  }

  @override
  String get settingsAboutLegalese => 'Notenbelohnungs-Tracker für Schüler';

  @override
  String get settingsAboutAppName => 'Bonifatus';

  @override
  String get settingsGradingConfig => 'Notenkonfiguration';

  @override
  String get settingsGradingConfigSubtitle => 'Noten-Tier-Multiplikatoren';

  @override
  String get settingsGradeTierMultipliers => 'Noten-Tier-Multiplikatoren';

  @override
  String settingsEditMultiplier(String label) {
    return 'Multiplikator bearbeiten: $label';
  }

  @override
  String get settingsTierBestLabel => 'Note 1–2 (sehr gut, gut)';

  @override
  String get settingsTierSecondLabel => 'Note 3 (befriedigend)';

  @override
  String get settingsTierThirdLabel => 'Note 4 (ausreichend)';

  @override
  String get settingsTierBelowLabel => 'Note 5–6 (mangelhaft, ungenügend)';

  @override
  String get settingsFailedToLoadChildren =>
      'Kinder konnten nicht geladen werden';

  @override
  String get settingsNoChildrenConnected => 'Keine Kinder verbunden';

  @override
  String dashboardHiName(String name) {
    return 'Hallo $name 👋';
  }

  @override
  String get dashboardSubtitle => 'Verfolge deine Noten, verdiene Belohnungen';

  @override
  String get dashboardThisWeek => 'Diese Woche';

  @override
  String get dashboardRecentNotes => 'Aktuelle Noten';

  @override
  String get dashboardSavedResults => 'Gespeicherte Ergebnisse';

  @override
  String get dashboardQuickCalculate => 'Schnellberechnung';

  @override
  String get dashboardCouldNotLoadNotes => 'Noten konnten nicht geladen werden';

  @override
  String get dashboardNoNotesYet => 'Noch keine Noten';

  @override
  String get dashboardCouldNotLoadResults =>
      'Ergebnisse konnten nicht geladen werden';

  @override
  String get dashboardNoSavedResultsYet =>
      'Noch keine gespeicherten Ergebnisse';

  @override
  String get calculatorTitle => 'Notenrechner';

  @override
  String get calculatorGradingSystem => 'Benotungssystem';

  @override
  String get calculatorClass => 'Klasse';

  @override
  String get calculatorTerm => 'Halbjahr';

  @override
  String get calculatorSchoolYear => 'Schuljahr';

  @override
  String get calculatorLabelOptional => 'Bezeichnung (optional)';

  @override
  String get calculatorGradePlanner => 'Notenplaner';

  @override
  String get calculatorGradePlannerHint =>
      'Klasse und Halbjahr oben einstellen, dann auf \"Fach hinzufügen\" tippen.';

  @override
  String get calculatorAddSubject => 'Fach hinzufügen';

  @override
  String get calculatorSearchSubjects => 'Fächer suchen…';

  @override
  String get calculatorGradeLabel => 'Note';

  @override
  String get calculatorWeightLabel => 'Gewichtung';

  @override
  String get calculatorWeightTooltip =>
      'Höhere Gewichtung = mehr Bonus. 2× für schwierigere Prüfungen verwenden.';

  @override
  String get calculatorSelectSubjectValidator => 'Bitte ein Fach auswählen';

  @override
  String get calculatorSelectGradeValidator => 'Bitte eine Note auswählen';

  @override
  String get calculatorCoreSubjects => 'Kernfächer';

  @override
  String get calculatorOther => 'Sonstige';

  @override
  String get calculatorTotalBonus => 'Gesamtbonus';

  @override
  String get calculatorSaveResult => 'Ergebnis speichern';

  @override
  String get calculatorResultSaved => 'Ergebnis gespeichert!';

  @override
  String get calculatorSaveChanges => 'Änderungen speichern';

  @override
  String get calculatorTierExcellent => 'Sehr gut';

  @override
  String get calculatorTierGood => 'Gut';

  @override
  String get calculatorTierSatisfactory => 'Befriedigend';

  @override
  String get calculatorTierBelow => 'Unter Schwelle';

  @override
  String get calculatorSettingsTooltip => 'Einstellungen';

  @override
  String get notesTitle => 'Noten';

  @override
  String get notesNoNotesYet => 'Noch keine Noten';

  @override
  String get notesTapToCaptureFirst =>
      'Tippe + um deine erste Note aufzunehmen';

  @override
  String get notesFailedToLoad => 'Noten konnten nicht geladen werden';

  @override
  String get genericRetry => 'Wiederholen';

  @override
  String get notesRetry => 'Wiederholen';

  @override
  String get notesViewCycleSummary => 'Zyklusbericht anzeigen';

  @override
  String get notesDeleteGradeTitle => 'Note löschen';

  @override
  String get notesDeleteGradeConfirm =>
      'Möchtest du diese Note wirklich löschen?';

  @override
  String get notesDelete => 'Löschen';

  @override
  String get notesCancel => 'Abbrechen';

  @override
  String get notesThisWeek => 'Diese Woche';

  @override
  String get notesLastWeek => 'Letzte Woche';

  @override
  String get noteDetailTitle => 'Notendetails';

  @override
  String get noteDetailCouldNotLoad => 'Notiz konnte nicht geladen werden';

  @override
  String get noteDetailNotFound => 'Note nicht gefunden';

  @override
  String get noteDetailDateCaptured => 'Aufnahmedatum';

  @override
  String get noteDetailQualityTier => 'Qualitätsstufe';

  @override
  String get noteDetailSettlement => 'Abrechnung';

  @override
  String get noteDetailSettled => 'Abgerechnet';

  @override
  String get noteDetailPending => 'Ausstehend';

  @override
  String get noteDetailTier1 => 'Stufe 1 — Sehr gut';

  @override
  String get noteDetailTier2 => 'Stufe 2 — Gut';

  @override
  String get noteDetailTier3 => 'Stufe 3 — Befriedigend';

  @override
  String get noteDetailTierBelow => 'Unter Schwelle';

  @override
  String get noteDetailDeleteTitle => 'Notiz löschen';

  @override
  String get noteDetailDeleteConfirm =>
      'Möchtest du diese Notiz wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.';

  @override
  String get noteDetailDelete => 'Löschen';

  @override
  String get noteDetailCancel => 'Abbrechen';

  @override
  String get captureTitle => 'Note aufnehmen';

  @override
  String get capturePositionGrade =>
      'Positioniere die Note so, dass sie gut sichtbar ist';

  @override
  String get captureChooseFromGallery => 'Aus Galerie wählen';

  @override
  String get captureTakePhoto => 'Foto aufnehmen';

  @override
  String get captureLoadingEntry => 'Noteneingabe wird geladen...';

  @override
  String get captureEnterGrade => 'Note eingeben';

  @override
  String get captureSelectSubjectGrade => 'Fach und Note auswählen';

  @override
  String get captureSubjectLabel => 'Fach';

  @override
  String get captureGradeLabel => 'Note';

  @override
  String get captureNoSubjectsLoaded => 'Keine Fächer geladen';

  @override
  String get captureSelectSubjectAndGrade => 'Bitte Fach und Note auswählen';

  @override
  String get captureSaveGrade => 'Note speichern';

  @override
  String get captureCancel => 'Abbrechen';

  @override
  String get cycleSummaryTitle => 'Zyklusbericht';

  @override
  String get cycleSummaryCouldNotLoad => 'Noten konnten nicht geladen werden';

  @override
  String get cycleSummaryWeekly => 'Wöchentlich';

  @override
  String get cycleSummaryNotesInCycle => 'Noten in diesem Zyklus';

  @override
  String get cycleSummaryNoGrades => 'Keine Noten in diesem Zeitraum';

  @override
  String get cycleSummaryPositive => 'Positiv';

  @override
  String get cycleSummaryNet => 'Netto';

  @override
  String get resultsTitle => 'Gespeicherte Ergebnisse';

  @override
  String get resultsFailedToLoad => 'Ergebnisse konnten nicht geladen werden';

  @override
  String get resultsRetry => 'Wiederholen';

  @override
  String get resultsNoResults => 'Noch keine gespeicherten Ergebnisse';

  @override
  String get resultsUseCalculator =>
      'Verwende den Rechner, um dein erstes Halbjahresergebnis zu speichern.';

  @override
  String get resultsOpenCalculator => 'Rechner öffnen';

  @override
  String get termDetailTitle => 'Halbjahresergebnis';

  @override
  String get termDetailCouldNotLoad => 'Halbjahr konnte nicht geladen werden';

  @override
  String get termDetailNotFound => 'Halbjahr nicht gefunden';

  @override
  String get termDetailAverage => 'Durchschnitt';

  @override
  String get termDetailBonus => 'Bonus';

  @override
  String get termDetailSubjects => 'Fächer';

  @override
  String get termDetailSubjectBreakdown => 'Fächerübersicht';

  @override
  String get insightsTitle => 'Erkenntnisse';

  @override
  String get insightsFailedToLoad =>
      'Erkenntnisse konnten nicht geladen werden';

  @override
  String get insightsRetry => 'Wiederholen';

  @override
  String get insightsNoGradesYet => 'Noch keine Noten';

  @override
  String get insightsAddGradesHint =>
      'Noten in der Noten-Registerkarte hinzufügen.';

  @override
  String get insightsBonusPointsLastMonths => 'Bonuspunkte — Letzte 6 Monate';

  @override
  String get insightsNoBonusPoints =>
      'Keine Bonuspunkte in den letzten 6 Monaten';

  @override
  String get insightsGradeDistribution => 'Notenverteilung';

  @override
  String get insightsThisWeek => 'Diese Woche';

  @override
  String get insightsAllTime => 'Gesamt';

  @override
  String get insightsGrades => 'Noten';

  @override
  String get insightsEarned => 'Verdient';

  @override
  String get insightsUnsettled => 'Nicht abgerechnet';

  @override
  String get insightsTotalPts => 'Gesamtpunkte';

  @override
  String get insightsPending => 'Ausstehend';

  @override
  String get periodWeek => 'Woche';

  @override
  String get periodMonth => 'Monat';

  @override
  String get periodAllTime => 'Gesamt';

  @override
  String get insightsTierBest => 'Sehr gut (1–1,4)';

  @override
  String get insightsTierGood => 'Gut (1,5–2,4)';

  @override
  String get insightsTierOk => 'Befriedigend (2,5–3,4)';

  @override
  String get insightsTierBelow => 'Schwächer (ab 3,5)';

  @override
  String parentDashboardHiName(String name) {
    return 'Hallo $name';
  }

  @override
  String get parentDashboardOverview => 'Übersicht deiner Kinder';

  @override
  String get parentDashboardSummary => 'Zusammenfassung';

  @override
  String get parentDashboardChildren => 'Kinder';

  @override
  String get parentDashboardPending => 'Ausstehend';

  @override
  String get parentDashboardGrades => 'Noten';

  @override
  String get parentDashboardChildrenOverview => 'Kinderübersicht';

  @override
  String get parentDashboardRecentGrade => 'Aktuelle Note';

  @override
  String get parentDashboardCouldNotLoadChildren =>
      'Kinderdaten konnten nicht geladen werden';

  @override
  String get childrenTitle => 'Kinder';

  @override
  String get childrenNoChildrenConnected => 'Keine Kinder verbunden';

  @override
  String get childrenShareQrHint =>
      'Teile einen Einladungs-QR-Code, um einen Schüler zu verbinden';

  @override
  String get childrenShowInviteQr => 'Einladungs-QR anzeigen';

  @override
  String get childrenInviteStudent => 'Schüler einladen';

  @override
  String get childrenFailedToCreateInvite =>
      'Einladung konnte nicht erstellt werden';

  @override
  String get childrenRetry => 'Wiederholen';

  @override
  String get childrenClose => 'Schließen';

  @override
  String get childrenFailedToLoad => 'Kinder konnten nicht geladen werden';

  @override
  String get childDetailTitle => 'Kinddetails';

  @override
  String get childDetailCouldNotLoad => 'Daten konnten nicht geladen werden';

  @override
  String get childDetailNotFound => 'Kind nicht gefunden';

  @override
  String get childDetailTermResults => 'Halbjahresergebnisse';

  @override
  String get childDetailNoTermResults =>
      'Noch keine Halbjahresergebnisse gespeichert.';

  @override
  String get childDetailCouldNotLoadTermResults =>
      'Halbjahresergebnisse konnten nicht geladen werden';

  @override
  String get childDetailQuickGrades => 'Testberichte';

  @override
  String get childDetailNoQuickGrades => 'Noch keine Testberichte';

  @override
  String get childDetailGrades => 'Noten';

  @override
  String get childDetailTotalPts => 'Gesamtpunkte';

  @override
  String get childDetailPending => 'Ausstehend';

  @override
  String get childDetailSettled => 'Abgerechnet';

  @override
  String get childDetailBonus => 'Bonus';

  @override
  String get childDetailStatus => 'Status';

  @override
  String get rewardsTitle => 'Belohnungen';

  @override
  String get rewardsTabQuickGrades => 'Schnellnoten';

  @override
  String get rewardsTabGrades => 'Noten';

  @override
  String get rewardsTabSummary => 'Zusammenfassung';

  @override
  String get rewardsTabHistory => 'Verlauf';

  @override
  String get rewardsHistoryEmpty => 'Noch keine Abrechnungen';

  @override
  String get rewardsBadgeTerm => 'Zeugnis';

  @override
  String get rewardsNoChildrenConnected => 'Keine Kinder verbunden';

  @override
  String get rewardsFailedToLoadData =>
      'Belohnungsdaten konnten nicht geladen werden';

  @override
  String get rewardsRetry => 'Wiederholen';

  @override
  String get rewardsNoPendingGrades => 'Keine ausstehenden Noten';

  @override
  String get rewardsSettle => 'Abrechnen';

  @override
  String rewardsSettleBonusFor(String childName) {
    return 'Bonus für $childName abrechnen';
  }

  @override
  String get rewardsAmountToTransfer => 'Zu übertragender Betrag';

  @override
  String get rewardsCancel => 'Abbrechen';

  @override
  String get rewardsConfirmSettle => 'Abrechnung bestätigen';

  @override
  String get rewardsSettled => 'Abgerechnet!';

  @override
  String get rewardsSectionTermGrades => 'Zeugnisse';

  @override
  String rewardsSectionNotesWeek(String weekRange) {
    return 'Noten — $weekRange';
  }

  @override
  String rewardsGroupSettleBonusFor(String label, String childName) {
    return '$label für $childName abrechnen';
  }

  @override
  String get childrenSearchPlaceholder => 'Kinder suchen ...';

  @override
  String get insightsFilterAll => 'Alle';

  @override
  String get parentInsightsTitle => 'Erkenntnisse';

  @override
  String get parentInsightsFailedToLoad =>
      'Erkenntnisse konnten nicht geladen werden';

  @override
  String get parentInsightsRetry => 'Wiederholen';

  @override
  String get parentInsightsNoInsights => 'Noch keine Erkenntnisse';

  @override
  String get parentInsightsNoInsightsHint =>
      'Kinder verbinden, um ihre Notenerkenntnisse zu sehen';

  @override
  String get parentInsightsAllChildrenSummary =>
      'Alle Kinder — Zusammenfassung';

  @override
  String get parentInsightsTotalEarned => 'Gesamt verdient';

  @override
  String get parentInsightsPending => 'Ausstehend';

  @override
  String get parentInsightsChildren => 'Kinder';

  @override
  String get insightsReadyToSettle => 'Abzurechnen';

  @override
  String get insightsRecentActivity => 'Aktuelle Aktivität';

  @override
  String get insightsPendingPts => 'Ausstehende Pkt.';

  @override
  String get insightsUnsettledGrades => 'Offen';

  @override
  String get insightsToday => 'Heute';

  @override
  String get insightsYesterday => 'Gestern';

  @override
  String insightsDaysAgo(int days) {
    String _temp0 = intl.Intl.pluralLogic(
      days,
      locale: localeName,
      other: 'vor $days Tagen',
      one: 'vor 1 Tag',
    );
    return '$_temp0';
  }

  @override
  String get insightsNote => 'Note';

  @override
  String get insightsNotes => 'Noten';

  @override
  String rewardsSettleAmount(num pts) {
    return 'Abrechnen · $pts Pkt.';
  }

  @override
  String get navHome => 'Start';

  @override
  String get navCalculator => 'Rechner';

  @override
  String parentDashboardChildSubtitle(int count, num pts) {
    return '$count Noten · $pts Pkt. ausstehend';
  }

  @override
  String get homeActionCenterSubtitle => 'Das braucht deine Aufmerksamkeit';

  @override
  String homeUnsettledBannerTitle(num pts) {
    return '$pts Pkt. zum Auszahlen bereit';
  }

  @override
  String homeUnsettledBannerSub(int count) {
    return '$count offene Posten';
  }

  @override
  String get homeGoToInsights => 'Zu Analysen';

  @override
  String get homeTopPendingSection => 'Höchster ausstehender Posten';

  @override
  String get homeActiveTodaySection => 'Heute aktiv';

  @override
  String get homeActiveTodayEmpty =>
      'Keine Aktivität in den letzten 24 Stunden';

  @override
  String get homeAllSettledUp => 'Alles ausgezahlt!';

  @override
  String get termDetailDeleteTitle => 'Ergebnis löschen';

  @override
  String get termDetailDeleteConfirm =>
      'Bist du sicher, dass du dieses Ergebnis löschen möchtest? Diese Aktion kann nicht rückgängig gemacht werden.';

  @override
  String get termDetailDelete => 'Löschen';

  @override
  String get termDetailEditLabel => 'Bezeichnung bearbeiten';

  @override
  String get termDetailEditGrade => 'Note bearbeiten';

  @override
  String get termSettledBadge => 'Abgerechnet';

  @override
  String get termOpenBadge => 'Offen';

  @override
  String get calculatorLabelHint => 'z.B. Abschlussprüfung';

  @override
  String studentNotesCount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count Notizen',
      one: '$count Notiz',
    );
    return '$_temp0';
  }

  @override
  String calculatorNoSubjectsMatch(String query) {
    return 'Keine Fächer für \"$query\" gefunden';
  }

  @override
  String get calculatorRemoveSubject => 'Entfernen';

  @override
  String calculatorFailedToSave(String error) {
    return 'Speichern fehlgeschlagen: $error';
  }

  @override
  String calculatorSubjectsLabel(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count Fächer',
      one: '$count Fach',
    );
    return '$_temp0';
  }

  @override
  String calculatorGradeHint(String example) {
    return 'z.B. $example';
  }

  @override
  String childrenGradesCount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count Noten',
      one: '$count Note',
    );
    return '$_temp0';
  }

  @override
  String childrenUnsettledCount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count offen',
      one: '1 offen',
      zero: 'alles bezahlt',
    );
    return '$_temp0';
  }

  @override
  String get childrenView => 'Ansehen';

  @override
  String childrenPtsPending(num pts) {
    return '$pts Pkt. ausstehend';
  }

  @override
  String rewardsSummarySubtitle(int count, num pts) {
    return '$count Noten · $pts Pkt. gesamt';
  }

  @override
  String get subjectFallback => 'Fach';

  @override
  String genericFailedError(String error) {
    return 'Fehler: $error';
  }

  @override
  String get errorLoadingConfig => 'Konfiguration konnte nicht geladen werden';

  @override
  String forgotPasswordCooldownMessage(int seconds) {
    return 'Bitte warte $seconds Sekunden, bevor du einen neuen Code anforderst.';
  }

  @override
  String notesNetPointsLabel(String pts) {
    return 'Netto: $pts Pkt.';
  }

  @override
  String childrenInviteCode(String code) {
    return 'Code: $code';
  }

  @override
  String get ptsAbbr => 'Pkt';

  @override
  String get bonusPtsLabel => 'Bonuspkt';

  @override
  String get totalGradesLabel => 'Noten gesamt';

  @override
  String get classLabel => 'Klasse';

  @override
  String get genericRequestFailed => 'Anfrage fehlgeschlagen';

  @override
  String get parentFallback => 'Elternteil';

  @override
  String get calculatorSchoolYearHint => '2024/25';

  @override
  String get registerDateOfBirthLabel => 'Geburtsdatum';

  @override
  String get registerDateOfBirthHint => 'Geburtsdatum wählen';

  @override
  String get registerDateOfBirthRequired => 'Bitte Geburtsdatum auswählen';

  @override
  String get captureClassLevelLabel => 'Klasse';

  @override
  String get captureAnalyzingImage => 'Bild wird analysiert…';

  @override
  String get captureDetectedHint =>
      'Note erkannt – bitte prüfen und bestätigen';

  @override
  String get captureReviewGrades => 'Erkannte Noten prüfen';

  @override
  String captureNGradesDetected(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count Noten erkannt',
      one: '1 Note erkannt',
      zero: 'Keine Noten erkannt',
    );
    return '$_temp0';
  }

  @override
  String get captureAddEntry => 'Eintrag hinzufügen';

  @override
  String captureSaveAll(int count) {
    return '$count speichern';
  }

  @override
  String get captureSelectSubject => 'Tippen zum Auswählen';

  @override
  String get termTypeSemester1 => '1. Halbjahr';

  @override
  String get termTypeSemester2 => '2. Halbjahr';

  @override
  String get termTypeTrimester1 => 'Trimester 1';

  @override
  String get termTypeTrimester2 => 'Trimester 2';

  @override
  String get termTypeTrimester3 => 'Trimester 3';

  @override
  String get termTypeAnnual => 'Jährlich';

  @override
  String get nameUnknown => 'Unbekannt';

  @override
  String get gradingSystemGermanDefault => 'Deutsch 1–6';

  @override
  String get loginContinueWithGoogle => 'Mit Google fortfahren';

  @override
  String get loginContinueWithApple => 'Mit Apple fortfahren';

  @override
  String get googleProfileTitle => 'Profil vervollständigen';

  @override
  String get googleProfileSubtitle => 'Noch ein paar Details zum Einstieg.';

  @override
  String get googleProfileRoleRequired => 'Bitte wähle deine Rolle';

  @override
  String get registerPasswordHelper => 'Mindestens 12 Zeichen';

  @override
  String get aboutDescription =>
      'Bonifatus verwandelt Schulnoten in Familienbelohnungen. Schüler verdienen Bonuspunkte für gute Noten, Eltern setzen die Belohnungen.';

  @override
  String get aboutPrivacyPolicy => 'Datenschutzerklärung';

  @override
  String get aboutTermsOfService => 'Nutzungsbedingungen';

  @override
  String get settingsSectionConnectedChildren => 'Verbundene Kinder';

  @override
  String get settingsChildBirthday => 'Geburtstag';

  @override
  String get settingsChildSchool => 'Schule';

  @override
  String get settingsChildNotSpecified => 'Nicht angegeben';

  @override
  String settingsChildStats(int grades, num pts, num pending) {
    return '$grades Noten · $pts Pkt. gesamt · $pending ausstehend';
  }

  @override
  String get settleTitle => 'Abrechnen';

  @override
  String get settleTabPending => 'Ausstehend';

  @override
  String get settleTabHistory => 'Verlauf';

  @override
  String get settleNoPackages => 'Keine Pakete zur Abrechnung';

  @override
  String get settleLoadError => 'Pakete konnten nicht geladen werden';

  @override
  String get settleRetry => 'Erneut versuchen';

  @override
  String get settleFilterAll => 'Alle';

  @override
  String get settleFilterReportCards => 'Zeugnisse';

  @override
  String get settleFilterPeriods => 'Notenzeiträume';

  @override
  String get settleReportCardBadge => 'Zeugnis';

  @override
  String get settleGradePeriodBadge => 'Notenzeitraum';

  @override
  String get settleOngoingBadge => 'Laufend';

  @override
  String settlePackageItems(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count Einträge',
      one: '1 Eintrag',
    );
    return '$_temp0';
  }

  @override
  String get settlePackageButton => 'Paket abrechnen';

  @override
  String get settleConfirmTitle => 'Abrechnung bestätigen';

  @override
  String settleConfirmBody(num pts, String childName) {
    return '$pts Pkt. an $childName übertragen';
  }

  @override
  String get settleConfirmButton => 'Bestätigen';

  @override
  String get settleSuccess => 'Paket abgerechnet!';

  @override
  String get settlePeriodLabel => 'Notenzeitraum-Gruppierung';

  @override
  String get settlePeriodWeekly => 'Wöchentlich';

  @override
  String get settlePeriodMonthly => 'Monatlich';

  @override
  String get settlePeriodQuarterly => 'Vierteljährlich';

  @override
  String settleSchoolYear(String year) {
    return 'Schuljahr $year';
  }

  @override
  String settleClassLevel(int level) {
    return 'Klasse $level';
  }

  @override
  String get termDetailEditFull => 'Bericht bearbeiten';

  @override
  String get insightsGradeTrend => 'Notenverlauf';

  @override
  String get insightsGradeTrendSubtitle => 'Halbjahresdurchschnitte im Verlauf';

  @override
  String get insightsNoTermResults => 'Noch keine Rechnergebnisse';

  @override
  String get insightsSubjectRankings => 'Fach-Rankings';

  @override
  String get insightsBestSubject => 'Bestes Fach';

  @override
  String get insightsWorstSubject => 'Verbesserungspotenzial';

  @override
  String get insightsStreak => 'Aktuelle Serie';

  @override
  String insightsStreakWeeks(int count) {
    return '$count Wo.';
  }

  @override
  String get insightsBestGrade => 'Beste Note';

  @override
  String get insightsWorstGrade => 'Niedrigste Note';

  @override
  String get insightsNoStreak => 'Starte deine Serie!';

  @override
  String homeChildPts(num pts) {
    return '$pts Pkt.';
  }

  @override
  String homeChildGrades(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count Noten',
      one: '1 Note',
    );
    return '$_temp0';
  }

  @override
  String get settingsSectionSchool => 'Schuldaten';

  @override
  String get settingsSchoolInfo => 'Schule & Notensystem';

  @override
  String get settingsSchoolInfoDesc =>
      'Schuldaten fuer genaue Bonusberechnungen konfigurieren';

  @override
  String get profileSchoolTown => 'Schulstadt';

  @override
  String get profileSchoolTownPlaceholder => 'z.B. Muenchen';

  @override
  String get profileSchoolName => 'Schulname';

  @override
  String get profileSchoolNamePlaceholder => 'z.B. Maximilians-Gymnasium';

  @override
  String get profileSemesterSystem => 'Halbjahressystem';

  @override
  String get profileSemesterCount2 => '2 Halbjahre pro Jahr';

  @override
  String get profileSemesterCount3 => '3 Trimester pro Jahr';

  @override
  String get profileSemesterCount4 => '4 Quartale pro Jahr';

  @override
  String get profileProgramLength => 'Schullaufbahnlaenge';

  @override
  String get profileProgramLengthYears => 'Jahre';

  @override
  String get profileProgramLengthDefault => 'Standard';

  @override
  String get profileProgramLengthHint =>
      'Zur fairen Berechnung von Bonuspunkten bei unterschiedlichen Schullaufbahnen (z.B. G8 vs G9)';

  @override
  String get profileSaved => 'Profil gespeichert';

  @override
  String get insightsPeriodMonth => '1 Monat';

  @override
  String get insightsPeriod3Months => '3 Monate';

  @override
  String get insightsPeriodYear => '1 Jahr';

  @override
  String get insightsPeriodAll => 'Alle Zeit';

  @override
  String get filterAll => 'Alle';

  @override
  String get filterNotes => 'Noten';

  @override
  String get filterTestReports => 'Zeugnisse';

  @override
  String get filterSettled => 'Abgerechnet';

  @override
  String get filterUnsettled => 'Offen';

  @override
  String get filterGradeType => 'Notentyp';

  @override
  String get filterStatusLabel => 'Status';

  @override
  String get profileCompleteBanner => 'Profil einrichten';

  @override
  String get profileCompleteBannerBody =>
      'Füge Schule und Benotungssystem hinzu – für besseres Tracking und vorausgefüllte Berichte.';

  @override
  String get profileCompleteAction => 'Zu Einstellungen';

  @override
  String get settingsGradingSystem => 'Benotungssystem';

  @override
  String get settingsGradingSystemHint =>
      'Voreinstellung für den Notenrechner und Berichte.';

  @override
  String get registerTermsHint =>
      'Mit der Registrierung stimmst du unseren Nutzungsbedingungen zu.';

  @override
  String profileSetupCount(int completed, int total) {
    return '$completed von $total abgeschlossen';
  }

  @override
  String get profileSetupItemName => 'Dein Name';

  @override
  String get profileSetupItemBirthday => 'Geburtstag';

  @override
  String get profileSetupItemSchool => 'Schule';

  @override
  String get profileSetupItemGrading => 'Benotungssystem';

  @override
  String get parentNamePromptTitle => 'Deinen Namen hinzufügen';

  @override
  String get parentNamePromptBody => 'Damit deine Kinder dich finden können';

  @override
  String get settingsValueNotSet => 'Nicht angegeben';

  @override
  String get settingsBirthdayLabel => 'Geburtstag';

  @override
  String get settingsSendFeedback => 'Feedback senden';

  @override
  String get feedbackTitle => 'Bonifatus bewerten';

  @override
  String get feedbackSubtitle =>
      'Wie gefällt Ihnen Bonifatus? Ihre Bewertung geht direkt an unser Team.';

  @override
  String get feedbackCommentHint => 'Was können wir besser machen? (optional)';

  @override
  String get feedbackSend => 'Senden';

  @override
  String get feedbackThanks => 'Vielen Dank für Ihr Feedback!';

  @override
  String get feedbackError =>
      'Ihr Feedback konnte nicht gesendet werden. Bitte versuchen Sie es erneut.';

  @override
  String get feedbackSelectRating => 'Bitte wählen Sie zuerst eine Bewertung.';

  @override
  String feedbackStarLabel(int count) {
    return '$count von 5 Sternen';
  }

  @override
  String get parentalGateTitle => 'Für Eltern';

  @override
  String parentalGateQuestion(int a, int b) {
    return 'Bitte lösen, um fortzufahren: $a × $b = ?';
  }

  @override
  String get parentalGateAnswerHint => 'Antwort';

  @override
  String get parentalGateWrong =>
      'Das stimmt leider nicht. Bitte frag deine Eltern.';

  @override
  String get parentalGateContinue => 'Weiter';

  @override
  String get scanRatingQuestion => 'Wie gut wurden die Noten erkannt?';

  @override
  String get scanRatingThanks => 'Danke für deine Bewertung!';

  @override
  String get loginInvalidCredentials =>
      'E-Mail-Adresse oder Passwort ist falsch.';

  @override
  String get loginTooManyAttempts =>
      'Zu viele Anmeldeversuche. Bitte warte 15 Minuten und versuche es erneut.';

  @override
  String get loginEmailNotVerified =>
      'Bitte bestätige zuerst deine E-Mail-Adresse mit dem Code, den wir dir geschickt haben.';

  @override
  String get loginNetworkError =>
      'Bonifatus ist nicht erreichbar. Prüfe deine Internetverbindung und versuche es erneut.';

  @override
  String get loginServerError =>
      'Bei uns ist etwas schiefgelaufen. Bitte versuche es gleich noch einmal.';

  @override
  String get verifyEmailInvalidCode =>
      'Ungültiger oder abgelaufener Code. Prüfe den Code und versuche es erneut.';

  @override
  String get getStartedTitle => 'Hol dir deine erste Belohnung 🎯';

  @override
  String get getStartedBody =>
      'Zwei Schritte, dann zählt Bonifatus deine Noten:';

  @override
  String get getStartedAddGrade => 'Erste Note eintragen';

  @override
  String get getStartedAddGradeHint =>
      'Test fotografieren oder Note eingeben – dauert 10 Sekunden.';

  @override
  String get getStartedConnectParent => 'Mit Eltern verbinden';

  @override
  String get getStartedConnectParentHint =>
      'Deine Eltern installieren Bonifatus und zeigen dir einen QR-Code – scanne ihn in den Einstellungen.';

  @override
  String get verifyEmailSendNewCode => 'Neuen Code senden';

  @override
  String get verifyEmailCodeSent =>
      'Ein neuer Code ist unterwegs. Schau in deinen Posteingang und Spam-Ordner.';

  @override
  String get loginOrWithEmail => 'oder mit E-Mail';

  @override
  String get loginGoogleFailed =>
      'Die Anmeldung mit Google hat nicht geklappt. Bitte versuche es noch einmal.';

  @override
  String get loginAppleFailed =>
      'Die Anmeldung mit Apple hat nicht geklappt. Bitte versuche es noch einmal.';

  @override
  String get loginHelpUseGoogle =>
      'Mit Google registriert? Nutze oben den Google-Button.';

  @override
  String get loginHelpUseGoogleOrApple =>
      'Mit Google oder Apple registriert? Nutze oben den passenden Button.';

  @override
  String get loginHelpCreateAccount => 'Noch kein Konto? Jetzt erstellen';

  @override
  String get loginHelpResetPassword => 'Passwort vergessen? Jetzt zurücksetzen';

  @override
  String get inviteCardTitle => 'Verbinde dein Kind';

  @override
  String get inviteCardBody =>
      'Dein Kind trägt seine Noten in der eigenen App ein, und du siehst sie hier. Schick ihm eine Einladung – das dauert eine Minute.';

  @override
  String get inviteCardButton => 'Kind einladen';

  @override
  String get inviteDialogHint =>
      'Lass dein Kind diesen Code in seiner App scannen oder schick ihm den Link.';

  @override
  String get inviteShareButton => 'Einladung senden';

  @override
  String get inviteCopyLink => 'Link kopieren';

  @override
  String get inviteLinkCopied => 'Link kopiert';

  @override
  String get inviteShareSubject => 'Einladung zu Bonifatus';

  @override
  String inviteShareMessage(String url, String code) {
    return 'Komm zu Bonifatus! Öffne $url oder gib in der Bonifatus-App den Code $code ein. Der Code funktioniert einmal und gilt 7 Tage.';
  }

  @override
  String inviteValidUntil(String date) {
    return 'Einmal nutzbar · gültig bis $date';
  }

  @override
  String get inviteRevoke => 'Code widerrufen';

  @override
  String get inviteRevoked =>
      'Code widerrufen. Der alte Code und Link funktionieren nicht mehr.';

  @override
  String get inviteRevokeFailed =>
      'Der Code konnte nicht widerrufen werden. Bitte versuche es erneut.';

  @override
  String get inviteNewCode => 'Neuen Code erstellen';

  @override
  String get settingsEnterInviteCode => 'Code eingeben';

  @override
  String get settingsEnterInviteCodeTitle => 'Code deiner Eltern eingeben';

  @override
  String get settingsEnterInviteCodeHint =>
      'Gib den Code aus der Einladung deiner Eltern ein, zum Beispiel ABCDE-12345.';

  @override
  String get settingsInviteCodeLabel => 'Einladungscode';

  @override
  String get settingsInviteCodeIncomplete =>
      'Der Code hat 10 Buchstaben und Ziffern.';

  @override
  String get settingsConnectButton => 'Verbinden';

  @override
  String get redeemErrorInvalid =>
      'Diesen Code gibt es nicht. Prüfe ihn und versuche es erneut.';

  @override
  String get redeemErrorUsed =>
      'Dieser Code wurde schon benutzt. Bitte deine Eltern um einen neuen.';

  @override
  String get redeemErrorRevoked =>
      'Deine Eltern haben diesen Code widerrufen. Bitte um einen neuen.';

  @override
  String get redeemErrorExpired =>
      'Dieser Code ist abgelaufen. Bitte deine Eltern um einen neuen.';

  @override
  String redeemErrorRateLimited(int minutes) {
    return 'Zu viele falsche Codes. Bitte versuche es in $minutes Min. erneut.';
  }

  @override
  String get redeemErrorBusy => 'Bitte versuche es gleich noch einmal.';

  @override
  String get redeemErrorGeneric =>
      'Verbindung fehlgeschlagen. Prüfe deine Internetverbindung und versuche es erneut.';

  @override
  String get settingsDeleteAccountEmailLabel => 'Deine E-Mail-Adresse';

  @override
  String get settingsDeleteAccountEmailHint =>
      'Du meldest dich mit Google oder Apple an. Gib zur Bestätigung deine E-Mail-Adresse ein.';

  @override
  String get settingsDeleteAccountWrongPassword => 'Falsches Passwort.';

  @override
  String get settingsDeleteAccountEmailMismatch =>
      'Die E-Mail-Adresse passt nicht zu diesem Konto.';

  @override
  String get settingsDeleteAccountError =>
      'Das Konto konnte nicht gelöscht werden. Bitte versuche es noch einmal.';

  @override
  String get trialHomeTitle => 'Willkommen bei Bonifatus';

  @override
  String get trialCardTitle => 'Ausprobieren ohne Konto';

  @override
  String get trialCardBody =>
      'Deine Noten bleiben nur auf diesem Handy. Mit einem kostenlosen Konto sind sie gesichert und du kannst deine Familie verbinden.';

  @override
  String get trialCreateAccount => 'Kostenloses Konto erstellen';

  @override
  String get trialSignIn => 'Ich habe schon ein Konto';

  @override
  String get trialContinueWithout => 'Ohne Konto weiter';

  @override
  String get trialSavedOnDevice =>
      'Auf diesem Handy gespeichert. Mit einem Konto ist es gesichert und deine Familie sieht es.';

  @override
  String get trialConnectNeedsAccount =>
      'Zum Verbinden mit deinen Eltern brauchst du ein kostenloses Konto – mit Google in wenigen Sekunden.';

  @override
  String get getStartedEnterReportCard => 'Zeugnis eintragen';

  @override
  String trialMovedToAccount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count Einträge von diesem Handy sind jetzt in deinem Konto.',
      one: '1 Eintrag von diesem Handy ist jetzt in deinem Konto.',
    );
    return '$_temp0';
  }
}
