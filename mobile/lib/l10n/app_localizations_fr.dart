// ignore: unused_import
import 'package:intl/intl.dart' as intl;
import 'app_localizations.dart';

// ignore_for_file: type=lint

/// The translations for French (`fr`).
class AppLocalizationsFr extends AppLocalizations {
  AppLocalizationsFr([String locale = 'fr']) : super(locale);

  @override
  String get appName => 'Bonifatus';

  @override
  String get loginWelcomeBack => 'Bon retour';

  @override
  String get loginSignInSubtitle => 'Connecte-toi à ton compte';

  @override
  String get loginEmailLabel => 'E-mail';

  @override
  String get loginEmailValidator => 'Entre une adresse e-mail valide';

  @override
  String get loginPasswordLabel => 'Mot de passe';

  @override
  String get loginPasswordValidator => 'Entre ton mot de passe';

  @override
  String get loginForgotPassword => 'Mot de passe oublié ?';

  @override
  String get loginSignInButton => 'Se connecter';

  @override
  String get loginBiometricButton => 'Se connecter avec la biométrie';

  @override
  String get loginNoAccountPrompt => 'Pas encore de compte ? ';

  @override
  String get loginSignUpLink => 'S\'inscrire';

  @override
  String get registerStep1Title => 'Comment tu t\'appelles ?';

  @override
  String get registerStep1Subtitle =>
      'C\'est ainsi que tu apparaîtras aux autres.';

  @override
  String get registerFullNameLabel => 'Nom complet';

  @override
  String get registerContinueButton => 'Continuer';

  @override
  String get registerStep2Title => 'Je suis...';

  @override
  String get registerStep2Subtitle =>
      'Choisis ton rôle pour la bonne expérience.';

  @override
  String get registerRoleStudentTitle => 'Élève';

  @override
  String get registerRoleStudentSubtitle =>
      'Suivre mes notes et gagner des récompenses';

  @override
  String get registerRoleParentTitle => 'Parent';

  @override
  String get registerRoleParentSubtitle =>
      'Définir des récompenses et surveiller les progrès';

  @override
  String get registerStep3Title => 'Créer ton compte';

  @override
  String get registerStep3Subtitle => 'Presque là !';

  @override
  String get registerEmailLabel => 'E-mail';

  @override
  String get registerPasswordLabel => 'Mot de passe';

  @override
  String get registerConfirmPasswordLabel => 'Confirmer le mot de passe';

  @override
  String get registerCreateAccountButton => 'Créer un compte';

  @override
  String get registerAlreadyHaveAccount => 'Déjà un compte ? ';

  @override
  String get registerSignInLink => 'Se connecter';

  @override
  String get registerPasswordsDoNotMatch =>
      'Les mots de passe ne correspondent pas';

  @override
  String get registerPasswordTooShort =>
      'Le mot de passe doit contenir au moins 12 caractères';

  @override
  String get registerFailed => 'Inscription échouée. Veuillez réessayer.';

  @override
  String get forgotPasswordAppBarTitle => 'Réinitialiser le mot de passe';

  @override
  String get forgotPasswordStep1Title => 'Mot de passe oublié ?';

  @override
  String get forgotPasswordStep1Subtitle =>
      'Entre ton e-mail et nous t\'enverrons un code de réinitialisation.';

  @override
  String get forgotPasswordEmailLabel => 'E-mail';

  @override
  String get forgotPasswordSendCodeButton => 'Envoyer le code';

  @override
  String get forgotPasswordStep2Title => 'Vérifie tes e-mails';

  @override
  String forgotPasswordStep2Subtitle(String email) {
    return 'Entre le code que nous avons envoyé à $email.';
  }

  @override
  String get forgotPasswordResetCodeLabel => 'Code de réinitialisation';

  @override
  String get forgotPasswordNewPasswordLabel => 'Nouveau mot de passe';

  @override
  String get forgotPasswordResetButton => 'Réinitialiser le mot de passe';

  @override
  String get forgotPasswordResendCode => 'Renvoyer le code';

  @override
  String get forgotPasswordUpdatedSnackbar =>
      'Mot de passe mis à jour ! Connecte-toi avec ton nouveau mot de passe.';

  @override
  String get verifyEmailAppBarTitle => 'Vérifier l\'e-mail';

  @override
  String get verifyEmailTitle => 'Vérifie tes e-mails';

  @override
  String verifyEmailSubtitle(String email) {
    return 'Entre le code à 6 chiffres envoyé à\n$email';
  }

  @override
  String get verifyEmailButton => 'Vérifier';

  @override
  String get verifyEmailFailed => 'Vérification échouée. Veuillez réessayer.';

  @override
  String get onboardingSkip => 'Passer';

  @override
  String get onboardingNext => 'Suivant';

  @override
  String get onboardingGetStarted => 'Commencer';

  @override
  String get onboardingNoAccountPrompt => 'Pas encore de compte ? ';

  @override
  String get onboardingSignUpLink => 'S\'inscrire';

  @override
  String get onboardingPage1Title => 'Transforme tes notes\nen récompenses';

  @override
  String get onboardingPage1Body =>
      'Les élèves gagnent des points bonus pour chaque bonne note. Les parents définissent les récompenses. Tout le monde gagne.';

  @override
  String get onboardingPage2Title =>
      'Photographie une note,\ngagne instantanément';

  @override
  String get onboardingPage2Body =>
      'Photographie tout travail scolaire noté. L\'application lit la matière et la note automatiquement.';

  @override
  String get onboardingPage3Title => 'Suivre les progrès\nensemble';

  @override
  String get onboardingPage3Body =>
      'Parents et élèves voient les mêmes informations — notes, bonus et tendances au fil du temps.';

  @override
  String get settingsTitle => 'Paramètres';

  @override
  String get settingsSectionPreferences => 'Préférences';

  @override
  String get settingsSectionAccount => 'Compte';

  @override
  String get settingsSectionConnectedParents => 'Parents connectés';

  @override
  String get settingsSectionApp => 'Application';

  @override
  String get settingsAppearanceLabel => 'Apparence';

  @override
  String get settingsThemeSystem => 'Système';

  @override
  String get settingsThemeLight => 'Clair';

  @override
  String get settingsThemeDark => 'Sombre';

  @override
  String get settingsLanguageLabel => 'Langue';

  @override
  String get settingsLanguageAuto => 'Auto';

  @override
  String get settingsLanguageAutoSystem => 'Auto (Système)';

  @override
  String get settingsEditProfile => 'Modifier le profil';

  @override
  String get settingsChangePassword => 'Changer le mot de passe';

  @override
  String get settingsChangeEmail => 'Changer l\'e-mail';

  @override
  String get settingsBiometricLogin => 'Connexion biométrique';

  @override
  String get settingsBiometricVerifyFailed =>
      'Échec de la vérification biométrique. Veuillez réessayer.';

  @override
  String get settingsDeleteAccount => 'Supprimer le compte';

  @override
  String get settingsDeleteAccountDialogTitle => 'Supprimer le compte';

  @override
  String get settingsDeleteAccountDialogContent =>
      'Cela supprimera définitivement ton compte et toutes tes données. Cette action est irréversible.';

  @override
  String get settingsDeleteAccountConfirm => 'Supprimer le compte';

  @override
  String get settingsCancel => 'Annuler';

  @override
  String get settingsAbout => 'À propos';

  @override
  String get settingsRateApp => 'Noter Bonifatus';

  @override
  String get settingsLogOut => 'Se déconnecter';

  @override
  String get settingsNoParentsConnected => 'Aucun parent connecté';

  @override
  String get settingsScanQr => 'Scanner QR';

  @override
  String get settingsAddAnotherParent => 'Ajouter un autre parent';

  @override
  String get settingsScanParentQrTitle => 'Scanner le QR du parent';

  @override
  String get settingsScanQrInstructions =>
      'Pointe la caméra vers le code QR affiché sur l\'appareil parent';

  @override
  String settingsConnectedSince(String date) {
    return 'Connecté le $date';
  }

  @override
  String get settingsRemoveConnection => 'Supprimer la connexion';

  @override
  String get settingsRemoveConnectionTitle => 'Supprimer la connexion';

  @override
  String get settingsRemoveConnectionContent =>
      'Êtes-vous sûr de vouloir supprimer cette connexion parentale ? Cette action est irréversible.';

  @override
  String get settingsRemoveConnectionSuccess => 'Connexion supprimée';

  @override
  String get settingsRemoveConnectionFailed =>
      'Échec de la suppression de la connexion';

  @override
  String get settingsParentConnected => 'Parent connecté !';

  @override
  String get settingsEditProfileTitle => 'Modifier le profil';

  @override
  String get settingsFullName => 'Nom complet';

  @override
  String get settingsNameCannotBeEmpty => 'Le nom ne peut pas être vide';

  @override
  String get settingsProfileUpdated => 'Profil mis à jour';

  @override
  String get settingsChangePasswordTitle => 'Changer le mot de passe';

  @override
  String get settingsCurrentPassword => 'Mot de passe actuel';

  @override
  String get settingsEnterCurrentPassword =>
      'Saisissez votre mot de passe actuel';

  @override
  String get settingsNewPassword => 'Nouveau mot de passe';

  @override
  String get settingsConfirmPassword => 'Confirmer le mot de passe';

  @override
  String get settingsEnterPassword => 'Entre un mot de passe';

  @override
  String get settingsMin12Chars => 'Minimum 12 caractères';

  @override
  String get settingsPasswordsDoNotMatch =>
      'Les mots de passe ne correspondent pas';

  @override
  String get settingsPasswordChanged => 'Mot de passe changé';

  @override
  String get settingsChangeEmailTitle => 'Changer l\'e-mail';

  @override
  String get settingsNewEmailAddress => 'Nouvelle adresse e-mail';

  @override
  String get settingsEnterEmail => 'Entre un e-mail';

  @override
  String get settingsEnterValidEmail => 'Entre un e-mail valide';

  @override
  String get settingsSendVerificationCode => 'Envoyer le code de vérification';

  @override
  String get settingsSending => 'Envoi en cours…';

  @override
  String settingsCodeSentTo(String email) {
    return 'Nous avons envoyé un code à 6 chiffres à $email.';
  }

  @override
  String get settingsVerificationCode => 'Code de vérification';

  @override
  String get settingsEnter6DigitCode => 'Entre le code à 6 chiffres';

  @override
  String get settingsEmailUpdated => 'E-mail mis à jour';

  @override
  String get settingsInvalidCode =>
      'Code invalide ou expiré. Veuillez réessayer.';

  @override
  String get settingsSave => 'Enregistrer';

  @override
  String settingsDeleteAccountFailed(String error) {
    return 'Échec de la suppression du compte : $error';
  }

  @override
  String get settingsAboutLegalese =>
      'Suivi des récompenses de notes pour les élèves';

  @override
  String get settingsAboutAppName => 'Bonifatus';

  @override
  String get settingsGradingConfig => 'Configuration des notes';

  @override
  String get settingsGradingConfigSubtitle =>
      'Multiplicateurs de niveau de note';

  @override
  String get settingsGradeTierMultipliers =>
      'Multiplicateurs de niveau de note';

  @override
  String settingsEditMultiplier(String label) {
    return 'Modifier le multiplicateur : $label';
  }

  @override
  String get settingsTierBestLabel => 'Excellent (Note 1–2)';

  @override
  String get settingsTierSecondLabel => 'Bien (Note 3)';

  @override
  String get settingsTierThirdLabel => 'Satisfaisant (Note 4)';

  @override
  String get settingsTierBelowLabel => 'Insuffisant (Note 5–6)';

  @override
  String get settingsFailedToLoadChildren =>
      'Impossible de charger les enfants';

  @override
  String get settingsNoChildrenConnected => 'Aucun enfant connecté';

  @override
  String dashboardHiName(String name) {
    return 'Salut $name 👋';
  }

  @override
  String get dashboardSubtitle => 'Suis tes notes, gagne des récompenses';

  @override
  String get dashboardThisWeek => 'Cette semaine';

  @override
  String get dashboardRecentNotes => 'Notes récentes';

  @override
  String get dashboardSavedResults => 'Résultats enregistrés';

  @override
  String get dashboardQuickCalculate => 'Calcul rapide';

  @override
  String get dashboardCouldNotLoadNotes => 'Impossible de charger les notes';

  @override
  String get dashboardNoNotesYet => 'Pas encore de notes';

  @override
  String get dashboardCouldNotLoadResults =>
      'Impossible de charger les résultats';

  @override
  String get dashboardNoSavedResultsYet =>
      'Pas encore de résultats enregistrés';

  @override
  String get calculatorTitle => 'Calculateur de notes';

  @override
  String get calculatorGradingSystem => 'Système de notation';

  @override
  String get calculatorClass => 'Classe';

  @override
  String get calculatorTerm => 'Semestre';

  @override
  String get calculatorSchoolYear => 'Année scolaire';

  @override
  String get calculatorLabelOptional => 'Étiquette (optionnel)';

  @override
  String get calculatorGradePlanner => 'Planificateur de notes';

  @override
  String get calculatorGradePlannerHint =>
      'Définis ta classe et ton semestre, puis appuie sur \"Ajouter une matière\".';

  @override
  String get calculatorAddSubject => 'Ajouter une matière';

  @override
  String get calculatorSearchSubjects => 'Rechercher des matières…';

  @override
  String get calculatorGradeLabel => 'Note';

  @override
  String get calculatorWeightLabel => 'Pondération';

  @override
  String get calculatorWeightTooltip =>
      'Pondération plus élevée = plus de bonus. Utilise 2× pour les examens difficiles.';

  @override
  String get calculatorSelectSubjectValidator =>
      'Veuillez sélectionner une matière';

  @override
  String get calculatorSelectGradeValidator => 'Veuillez sélectionner une note';

  @override
  String get calculatorCoreSubjects => 'Matières principales';

  @override
  String get calculatorOther => 'Autres';

  @override
  String get calculatorTotalBonus => 'Bonus total';

  @override
  String get calculatorSaveResult => 'Enregistrer le résultat';

  @override
  String get calculatorResultSaved => 'Résultat enregistré !';

  @override
  String get calculatorSaveChanges => 'Enregistrer les modifications';

  @override
  String get calculatorTierExcellent => 'Excellent';

  @override
  String get calculatorTierGood => 'Bien';

  @override
  String get calculatorTierSatisfactory => 'Satisfaisant';

  @override
  String get calculatorTierBelow => 'En dessous du seuil';

  @override
  String get calculatorSettingsTooltip => 'Paramètres';

  @override
  String get notesTitle => 'Notes';

  @override
  String get notesNoNotesYet => 'Pas encore de notes';

  @override
  String get notesTapToCaptureFirst =>
      'Appuie sur + pour capturer ta première note';

  @override
  String get notesFailedToLoad => 'Impossible de charger les notes';

  @override
  String get genericRetry => 'Réessayer';

  @override
  String get notesRetry => 'Réessayer';

  @override
  String get notesViewCycleSummary => 'Voir le résumé du cycle';

  @override
  String get notesDeleteGradeTitle => 'Supprimer la note';

  @override
  String get notesDeleteGradeConfirm =>
      'Es-tu sûr de vouloir supprimer cette note ?';

  @override
  String get notesDelete => 'Supprimer';

  @override
  String get notesCancel => 'Annuler';

  @override
  String get notesThisWeek => 'Cette semaine';

  @override
  String get notesLastWeek => 'La semaine dernière';

  @override
  String get noteDetailTitle => 'Détail de la note';

  @override
  String get noteDetailCouldNotLoad => 'Impossible de charger la note';

  @override
  String get noteDetailNotFound => 'Note non trouvée';

  @override
  String get noteDetailDateCaptured => 'Date de capture';

  @override
  String get noteDetailQualityTier => 'Niveau de qualité';

  @override
  String get noteDetailSettlement => 'Règlement';

  @override
  String get noteDetailSettled => 'Réglé';

  @override
  String get noteDetailPending => 'En attente';

  @override
  String get noteDetailTier1 => 'Niveau 1 — Excellent';

  @override
  String get noteDetailTier2 => 'Niveau 2 — Bien';

  @override
  String get noteDetailTier3 => 'Niveau 3 — Satisfaisant';

  @override
  String get noteDetailTierBelow => 'En dessous du seuil';

  @override
  String get noteDetailDeleteTitle => 'Supprimer la note';

  @override
  String get noteDetailDeleteConfirm =>
      'Es-tu sûr de vouloir supprimer cette note ? Cette action est irréversible.';

  @override
  String get noteDetailDelete => 'Supprimer';

  @override
  String get noteDetailCancel => 'Annuler';

  @override
  String get captureTitle => 'Capturer une note';

  @override
  String get capturePositionGrade =>
      'Positionne la note pour qu\'elle soit clairement visible';

  @override
  String get captureChooseFromGallery => 'Choisir dans la galerie';

  @override
  String get captureTakePhoto => 'Prendre une photo';

  @override
  String get captureLoadingEntry => 'Chargement de la saisie de note...';

  @override
  String get captureEnterGrade => 'Entrer une note';

  @override
  String get captureSelectSubjectGrade =>
      'Sélectionner la matière et la valeur de la note';

  @override
  String get captureSubjectLabel => 'Matière';

  @override
  String get captureGradeLabel => 'Note';

  @override
  String get captureNoSubjectsLoaded => 'Aucune matière chargée';

  @override
  String get captureSelectSubjectAndGrade =>
      'Veuillez sélectionner une matière et une note';

  @override
  String get captureSaveGrade => 'Enregistrer la note';

  @override
  String get captureCancel => 'Annuler';

  @override
  String get cycleSummaryTitle => 'Résumé du cycle';

  @override
  String get cycleSummaryCouldNotLoad => 'Impossible de charger les notes';

  @override
  String get cycleSummaryWeekly => 'Hebdomadaire';

  @override
  String get cycleSummaryNotesInCycle => 'Notes dans ce cycle';

  @override
  String get cycleSummaryNoGrades => 'Aucune note dans cette période';

  @override
  String get cycleSummaryPositive => 'Positif';

  @override
  String get cycleSummaryNet => 'Net';

  @override
  String get resultsTitle => 'Résultats enregistrés';

  @override
  String get resultsFailedToLoad => 'Impossible de charger les résultats';

  @override
  String get resultsRetry => 'Réessayer';

  @override
  String get resultsNoResults => 'Pas encore de résultats enregistrés';

  @override
  String get resultsUseCalculator =>
      'Utilise le calculateur pour enregistrer ton premier résultat semestriel.';

  @override
  String get resultsOpenCalculator => 'Ouvrir le calculateur';

  @override
  String get termDetailTitle => 'Résultat semestriel';

  @override
  String get termDetailCouldNotLoad => 'Impossible de charger le semestre';

  @override
  String get termDetailNotFound => 'Semestre non trouvé';

  @override
  String get termDetailAverage => 'Moyenne';

  @override
  String get termDetailBonus => 'Bonus';

  @override
  String get termDetailSubjects => 'Matières';

  @override
  String get termDetailSubjectBreakdown => 'Détail par matière';

  @override
  String get insightsTitle => 'Analyses';

  @override
  String get insightsFailedToLoad => 'Impossible de charger les analyses';

  @override
  String get insightsRetry => 'Réessayer';

  @override
  String get insightsNoGradesYet => 'Pas encore de notes';

  @override
  String get insightsAddGradesHint =>
      'Ajoute des notes dans l\'onglet Notes pour voir les analyses.';

  @override
  String get insightsBonusPointsLastMonths => 'Points bonus — 6 derniers mois';

  @override
  String get insightsNoBonusPoints =>
      'Aucun point bonus dans les 6 derniers mois';

  @override
  String get insightsGradeDistribution => 'Distribution des notes';

  @override
  String get insightsThisWeek => 'Cette semaine';

  @override
  String get insightsAllTime => 'Tout le temps';

  @override
  String get insightsGrades => 'Notes';

  @override
  String get insightsEarned => 'Gagnés';

  @override
  String get insightsUnsettled => 'Non réglés';

  @override
  String get insightsTotalPts => 'Total pts';

  @override
  String get insightsPending => 'En attente';

  @override
  String get periodWeek => 'Semaine';

  @override
  String get periodMonth => 'Mois';

  @override
  String get periodAllTime => 'Total';

  @override
  String get insightsTierBest => 'Excellent (1–1,4)';

  @override
  String get insightsTierGood => 'Bien (1,5–2,4)';

  @override
  String get insightsTierOk => 'Passable (2,5–3,4)';

  @override
  String get insightsTierBelow => 'Insuffisant (3,5+)';

  @override
  String parentDashboardHiName(String name) {
    return 'Salut $name';
  }

  @override
  String get parentDashboardOverview => 'Vue d\'ensemble de tes enfants';

  @override
  String get parentDashboardSummary => 'Résumé';

  @override
  String get parentDashboardChildren => 'Enfants';

  @override
  String get parentDashboardPending => 'En attente';

  @override
  String get parentDashboardGrades => 'Notes';

  @override
  String get parentDashboardChildrenOverview => 'Aperçu des enfants';

  @override
  String get parentDashboardRecentGrade => 'Note récente';

  @override
  String get parentDashboardCouldNotLoadChildren =>
      'Impossible de charger les données des enfants';

  @override
  String get childrenTitle => 'Enfants';

  @override
  String get childrenNoChildrenConnected => 'Aucun enfant connecté';

  @override
  String get childrenShareQrHint =>
      'Partage un QR code d\'invitation pour connecter un élève';

  @override
  String get childrenShowInviteQr => 'Afficher le QR d\'invitation';

  @override
  String get childrenInviteStudent => 'Inviter un élève';

  @override
  String get childrenFailedToCreateInvite =>
      'Impossible de créer l\'invitation';

  @override
  String get childrenRetry => 'Réessayer';

  @override
  String get childrenClose => 'Fermer';

  @override
  String get childrenFailedToLoad => 'Impossible de charger les enfants';

  @override
  String get childDetailTitle => 'Détail de l\'enfant';

  @override
  String get childDetailCouldNotLoad => 'Impossible de charger les données';

  @override
  String get childDetailNotFound => 'Enfant non trouvé';

  @override
  String get childDetailTermResults => 'Résultats semestriels';

  @override
  String get childDetailNoTermResults => 'Pas encore de résultats semestriels.';

  @override
  String get childDetailCouldNotLoadTermResults =>
      'Impossible de charger les résultats semestriels';

  @override
  String get childDetailQuickGrades => 'Bulletins de tests';

  @override
  String get childDetailNoQuickGrades => 'Pas encore de bulletins de tests';

  @override
  String get childDetailGrades => 'Notes';

  @override
  String get childDetailTotalPts => 'Total pts';

  @override
  String get childDetailPending => 'En attente';

  @override
  String get childDetailSettled => 'Réglé';

  @override
  String get childDetailBonus => 'Bonus';

  @override
  String get childDetailStatus => 'Statut';

  @override
  String get rewardsTitle => 'Récompenses';

  @override
  String get rewardsTabQuickGrades => 'Notes rapides';

  @override
  String get rewardsTabGrades => 'Notes';

  @override
  String get rewardsTabSummary => 'Résumé';

  @override
  String get rewardsTabHistory => 'Historique';

  @override
  String get rewardsHistoryEmpty => 'Aucun règlement encore';

  @override
  String get rewardsBadgeTerm => 'Période';

  @override
  String get rewardsNoChildrenConnected => 'Aucun enfant connecté';

  @override
  String get rewardsFailedToLoadData =>
      'Impossible de charger les données de récompenses';

  @override
  String get rewardsRetry => 'Réessayer';

  @override
  String get rewardsNoPendingGrades => 'Aucune note en attente';

  @override
  String get rewardsSettle => 'Régler';

  @override
  String rewardsSettleBonusFor(String childName) {
    return 'Régler le bonus pour $childName';
  }

  @override
  String get rewardsAmountToTransfer => 'Montant à transférer';

  @override
  String get rewardsCancel => 'Annuler';

  @override
  String get rewardsConfirmSettle => 'Confirmer le règlement';

  @override
  String get rewardsSettled => 'Réglé !';

  @override
  String get rewardsSectionTermGrades => 'Notes de trimestre';

  @override
  String rewardsSectionNotesWeek(String weekRange) {
    return 'Notes — $weekRange';
  }

  @override
  String rewardsGroupSettleBonusFor(String label, String childName) {
    return 'Régler $label pour $childName';
  }

  @override
  String get childrenSearchPlaceholder => 'Rechercher des enfants...';

  @override
  String get insightsFilterAll => 'Tous';

  @override
  String get parentInsightsTitle => 'Analyses';

  @override
  String get parentInsightsFailedToLoad => 'Impossible de charger les analyses';

  @override
  String get parentInsightsRetry => 'Réessayer';

  @override
  String get parentInsightsNoInsights => 'Pas encore d\'analyses';

  @override
  String get parentInsightsNoInsightsHint =>
      'Connecte des enfants pour voir leurs analyses de notes';

  @override
  String get parentInsightsAllChildrenSummary => 'Tous les enfants — Résumé';

  @override
  String get parentInsightsTotalEarned => 'Total gagné';

  @override
  String get parentInsightsPending => 'En attente';

  @override
  String get parentInsightsChildren => 'Enfants';

  @override
  String get insightsReadyToSettle => 'À régler';

  @override
  String get insightsRecentActivity => 'Activité récente';

  @override
  String get insightsPendingPts => 'Points en attente';

  @override
  String get insightsUnsettledGrades => 'Non réglé';

  @override
  String get insightsToday => 'Aujourd\'hui';

  @override
  String get insightsYesterday => 'Hier';

  @override
  String insightsDaysAgo(int days) {
    String _temp0 = intl.Intl.pluralLogic(
      days,
      locale: localeName,
      other: 'il y a $days jours',
      one: 'il y a 1 jour',
    );
    return '$_temp0';
  }

  @override
  String get insightsNote => 'note';

  @override
  String get insightsNotes => 'notes';

  @override
  String rewardsSettleAmount(num pts) {
    return 'Régler · $pts pts';
  }

  @override
  String get navHome => 'Accueil';

  @override
  String get navCalculator => 'Calculatrice';

  @override
  String parentDashboardChildSubtitle(int count, num pts) {
    return '$count notes · $pts pts en attente';
  }

  @override
  String get homeActionCenterSubtitle =>
      'Voici ce qui nécessite votre attention';

  @override
  String homeUnsettledBannerTitle(num pts) {
    return '$pts pts prêts à régler';
  }

  @override
  String homeUnsettledBannerSub(int count) {
    return '$count éléments en attente';
  }

  @override
  String get homeGoToInsights => 'Aller aux Analyses';

  @override
  String get homeTopPendingSection => 'Meilleur élément en attente';

  @override
  String get homeActiveTodaySection => 'Actifs aujourd\'hui';

  @override
  String get homeActiveTodayEmpty =>
      'Aucune activité dans les dernières 24 heures';

  @override
  String get homeAllSettledUp => 'Tout est réglé !';

  @override
  String get termDetailDeleteTitle => 'Supprimer le résultat';

  @override
  String get termDetailDeleteConfirm =>
      'Êtes-vous sûr de vouloir supprimer ce résultat ? Cette action est irréversible.';

  @override
  String get termDetailDelete => 'Supprimer';

  @override
  String get termDetailEditLabel => 'Modifier l\'intitulé';

  @override
  String get termDetailEditGrade => 'Modifier la note';

  @override
  String get termSettledBadge => 'Réglé';

  @override
  String get termOpenBadge => 'Ouvert';

  @override
  String get calculatorLabelHint => 'ex. Examen final';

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
    return 'Aucune matière ne correspond à \"$query\"';
  }

  @override
  String get calculatorRemoveSubject => 'Supprimer';

  @override
  String calculatorFailedToSave(String error) {
    return 'Échec de l\'enregistrement : $error';
  }

  @override
  String calculatorSubjectsLabel(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count matières',
      one: '$count matière',
    );
    return '$_temp0';
  }

  @override
  String calculatorGradeHint(String example) {
    return 'ex. $example';
  }

  @override
  String childrenGradesCount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count notes',
      one: '$count note',
    );
    return '$_temp0';
  }

  @override
  String childrenUnsettledCount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count en attente',
      one: '1 en attente',
      zero: 'tout réglé',
    );
    return '$_temp0';
  }

  @override
  String get childrenView => 'Voir';

  @override
  String childrenPtsPending(num pts) {
    return '$pts pts en attente';
  }

  @override
  String rewardsSummarySubtitle(int count, num pts) {
    return '$count notes · $pts pts au total';
  }

  @override
  String get subjectFallback => 'Matière';

  @override
  String genericFailedError(String error) {
    return 'Erreur : $error';
  }

  @override
  String get errorLoadingConfig => 'Impossible de charger la configuration';

  @override
  String forgotPasswordCooldownMessage(int seconds) {
    return 'Veuillez attendre $seconds secondes avant de demander un autre code.';
  }

  @override
  String notesNetPointsLabel(String pts) {
    return 'Net : $pts pts';
  }

  @override
  String childrenInviteCode(String code) {
    return 'Code : $code';
  }

  @override
  String get ptsAbbr => 'pts';

  @override
  String get bonusPtsLabel => 'pts bonus';

  @override
  String get totalGradesLabel => 'notes au total';

  @override
  String get classLabel => 'Classe';

  @override
  String get genericRequestFailed => 'Échec de la requête';

  @override
  String get parentFallback => 'Parent';

  @override
  String get calculatorSchoolYearHint => '2024/25';

  @override
  String get registerDateOfBirthLabel => 'Date de naissance';

  @override
  String get registerDateOfBirthHint => 'Choisir la date de naissance';

  @override
  String get registerDateOfBirthRequired =>
      'Veuillez sélectionner votre date de naissance';

  @override
  String get captureClassLevelLabel => 'Niveau de classe';

  @override
  String get captureAnalyzingImage => 'Analyse de l\'image…';

  @override
  String get captureDetectedHint => 'Note détectée — vérifier et confirmer';

  @override
  String get captureReviewGrades => 'Vérifier les notes détectées';

  @override
  String captureNGradesDetected(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count notes détectées',
      one: '1 note détectée',
      zero: 'Aucune note détectée',
    );
    return '$_temp0';
  }

  @override
  String get captureAddEntry => 'Ajouter une entrée';

  @override
  String captureSaveAll(int count) {
    return 'Enregistrer $count';
  }

  @override
  String get captureSelectSubject => 'Appuyer pour sélectionner';

  @override
  String get termTypeSemester1 => 'Semestre 1';

  @override
  String get termTypeSemester2 => 'Semestre 2';

  @override
  String get termTypeTrimester1 => 'Trimestre 1';

  @override
  String get termTypeTrimester2 => 'Trimestre 2';

  @override
  String get termTypeTrimester3 => 'Trimestre 3';

  @override
  String get termTypeAnnual => 'Annuel';

  @override
  String get nameUnknown => 'Inconnu';

  @override
  String get gradingSystemGermanDefault => 'Allemand 1–6';

  @override
  String get loginContinueWithGoogle => 'Continuer avec Google';

  @override
  String get loginContinueWithApple => 'Continuer avec Apple';

  @override
  String get googleProfileTitle => 'Complétez votre profil';

  @override
  String get googleProfileSubtitle => 'Encore quelques détails pour commencer.';

  @override
  String get googleProfileRoleRequired => 'Veuillez sélectionner votre rôle';

  @override
  String get registerPasswordHelper => 'Minimum 12 caractères';

  @override
  String get aboutDescription =>
      'Bonifatus transforme les notes scolaires en récompenses familiales. Les élèves gagnent des points bonus pour de bonnes notes, les parents définissent les récompenses.';

  @override
  String get aboutPrivacyPolicy => 'Politique de confidentialité';

  @override
  String get aboutTermsOfService => 'Conditions d\'utilisation';

  @override
  String get settingsSectionConnectedChildren => 'Enfants connectés';

  @override
  String get settingsChildBirthday => 'Date de naissance';

  @override
  String get settingsChildSchool => 'École';

  @override
  String get settingsChildNotSpecified => 'Non renseigné';

  @override
  String settingsChildStats(int grades, num pts, num pending) {
    return '$grades notes · $pts pts au total · $pending en attente';
  }

  @override
  String get settleTitle => 'Régler';

  @override
  String get settleTabPending => 'En attente';

  @override
  String get settleTabHistory => 'Historique';

  @override
  String get settleNoPackages => 'Aucun paquet à régler';

  @override
  String get settleLoadError => 'Impossible de charger les paquets';

  @override
  String get settleRetry => 'Réessayer';

  @override
  String get settleFilterAll => 'Tous';

  @override
  String get settleFilterReportCards => 'Bulletins';

  @override
  String get settleFilterPeriods => 'Périodes de notes';

  @override
  String get settleReportCardBadge => 'Bulletin';

  @override
  String get settleGradePeriodBadge => 'Période de notes';

  @override
  String get settleOngoingBadge => 'En cours';

  @override
  String settlePackageItems(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count éléments',
      one: '1 élément',
    );
    return '$_temp0';
  }

  @override
  String get settlePackageButton => 'Régler le paquet';

  @override
  String get settleConfirmTitle => 'Confirmer le règlement';

  @override
  String settleConfirmBody(num pts, String childName) {
    return 'Transférer $pts pts à $childName';
  }

  @override
  String get settleConfirmButton => 'Confirmer';

  @override
  String get settleSuccess => 'Paquet réglé !';

  @override
  String get settlePeriodLabel => 'Regroupement des périodes';

  @override
  String get settlePeriodWeekly => 'Hebdomadaire';

  @override
  String get settlePeriodMonthly => 'Mensuel';

  @override
  String get settlePeriodQuarterly => 'Trimestriel';

  @override
  String settleSchoolYear(String year) {
    return 'Année scolaire $year';
  }

  @override
  String settleClassLevel(int level) {
    return 'Classe $level';
  }

  @override
  String get termDetailEditFull => 'Modifier le rapport';

  @override
  String get insightsGradeTrend => 'Tendance des notes';

  @override
  String get insightsGradeTrendSubtitle => 'Moyennes par période';

  @override
  String get insightsNoTermResults => 'Aucun résultat calculateur';

  @override
  String get insightsSubjectRankings => 'Classement des matières';

  @override
  String get insightsBestSubject => 'Meilleure matière';

  @override
  String get insightsWorstSubject => 'À améliorer';

  @override
  String get insightsStreak => 'Série active';

  @override
  String insightsStreakWeeks(int count) {
    return '${count}s';
  }

  @override
  String get insightsBestGrade => 'Meilleure note';

  @override
  String get insightsWorstGrade => 'Note la plus basse';

  @override
  String get insightsNoStreak => 'Commencez votre série !';

  @override
  String homeChildPts(num pts) {
    return '$pts pts';
  }

  @override
  String homeChildGrades(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count notes',
      one: '1 note',
    );
    return '$_temp0';
  }

  @override
  String get settingsSectionSchool => 'Informations scolaires';

  @override
  String get settingsSchoolInfo => 'École et système de notation';

  @override
  String get settingsSchoolInfoDesc =>
      'Configurez vos données scolaires pour des calculs de bonus précis';

  @override
  String get profileSchoolTown => 'Ville de l\'école';

  @override
  String get profileSchoolTownPlaceholder => 'ex. Munich';

  @override
  String get profileSchoolName => 'Nom de l\'école';

  @override
  String get profileSchoolNamePlaceholder => 'ex. Maximilians-Gymnasium';

  @override
  String get profileSemesterSystem => 'Système semestriel';

  @override
  String get profileSemesterCount2 => '2 semestres par an';

  @override
  String get profileSemesterCount3 => '3 trimestres par an';

  @override
  String get profileSemesterCount4 => '4 trimestres par an';

  @override
  String get profileProgramLength => 'Durée du programme scolaire';

  @override
  String get profileProgramLengthYears => 'ans';

  @override
  String get profileProgramLengthDefault => 'standard';

  @override
  String get profileProgramLengthHint =>
      'Pour calculer équitablement les points bonus entre différents programmes scolaires';

  @override
  String get profileSaved => 'Profil enregistré';

  @override
  String get insightsPeriodMonth => '1 mois';

  @override
  String get insightsPeriod3Months => '3 mois';

  @override
  String get insightsPeriodYear => '1 an';

  @override
  String get insightsPeriodAll => 'Tout le temps';

  @override
  String get filterAll => 'Tous';

  @override
  String get filterNotes => 'Notes';

  @override
  String get filterTestReports => 'Bulletins';

  @override
  String get filterSettled => 'Réglé';

  @override
  String get filterUnsettled => 'En attente';

  @override
  String get filterGradeType => 'Type de note';

  @override
  String get filterStatusLabel => 'Statut';

  @override
  String get profileCompleteBanner => 'Configurer votre profil';

  @override
  String get profileCompleteBannerBody =>
      'Ajoutez votre école et système de notation pour un meilleur suivi et des rapports préremplis.';

  @override
  String get profileCompleteAction => 'Aller aux Paramètres';

  @override
  String get settingsGradingSystem => 'Système de notation';

  @override
  String get settingsGradingSystemHint =>
      'Définit la valeur par défaut pour la calculatrice et les rapports.';

  @override
  String get registerTermsHint =>
      'En créant un compte, vous acceptez nos Conditions d\'utilisation.';

  @override
  String profileSetupCount(int completed, int total) {
    return '$completed sur $total complétés';
  }

  @override
  String get profileSetupItemName => 'Votre nom';

  @override
  String get profileSetupItemBirthday => 'Anniversaire';

  @override
  String get profileSetupItemSchool => 'École';

  @override
  String get profileSetupItemGrading => 'Système de notation';

  @override
  String get parentNamePromptTitle => 'Ajoutez votre nom';

  @override
  String get parentNamePromptBody =>
      'Pour que vos enfants puissent vous trouver';

  @override
  String get settingsValueNotSet => 'Non renseigné';

  @override
  String get settingsBirthdayLabel => 'Anniversaire';

  @override
  String get settingsSendFeedback => 'Envoyer un avis';

  @override
  String get feedbackTitle => 'Évaluer Bonifatus';

  @override
  String get feedbackSubtitle =>
      'Que pensez-vous de Bonifatus ? Votre note est envoyée directement à notre équipe.';

  @override
  String get feedbackCommentHint =>
      'Que pourrions-nous améliorer ? (facultatif)';

  @override
  String get feedbackSend => 'Envoyer';

  @override
  String get feedbackThanks => 'Merci pour votre avis !';

  @override
  String get feedbackError =>
      'Votre avis n\'a pas pu être envoyé. Veuillez réessayer.';

  @override
  String get feedbackSelectRating => 'Veuillez d\'abord choisir une note.';

  @override
  String feedbackStarLabel(int count) {
    return '$count étoiles sur 5';
  }

  @override
  String get parentalGateTitle => 'Pour les parents';

  @override
  String parentalGateQuestion(int a, int b) {
    return 'Résolvez ceci pour continuer : $a × $b = ?';
  }

  @override
  String get parentalGateAnswerHint => 'Réponse';

  @override
  String get parentalGateWrong => 'Ce n\'est pas correct. Demande à un parent.';

  @override
  String get parentalGateContinue => 'Continuer';

  @override
  String get scanRatingQuestion => 'Les notes ont-elles été bien reconnues ?';

  @override
  String get scanRatingThanks => 'Merci pour ta note !';

  @override
  String get loginInvalidCredentials =>
      'L\'adresse e-mail ou le mot de passe est incorrect.';

  @override
  String get loginTooManyAttempts =>
      'Trop de tentatives de connexion. Attends 15 minutes puis réessaie.';

  @override
  String get loginEmailNotVerified =>
      'Confirme d\'abord ton adresse e-mail avec le code que nous t\'avons envoyé.';

  @override
  String get loginNetworkError =>
      'Impossible de joindre Bonifatus. Vérifie ta connexion internet et réessaie.';

  @override
  String get loginServerError =>
      'Un problème est survenu de notre côté. Réessaie dans un instant.';

  @override
  String get verifyEmailInvalidCode =>
      'Code invalide ou expiré. Vérifie le code et réessaie.';

  @override
  String get getStartedTitle => 'Gagne ta première récompense 🎯';

  @override
  String get getStartedBody => 'Deux étapes et Bonifatus compte tes notes :';

  @override
  String get getStartedAddGrade => 'Ajoute ta première note';

  @override
  String get getStartedAddGradeHint =>
      'Photographie un contrôle ou saisis une note – 10 secondes.';

  @override
  String get getStartedConnectParent => 'Connecte un parent';

  @override
  String get getStartedConnectParentHint =>
      'Ton parent installe Bonifatus et te montre un code QR – scanne-le dans Réglages.';

  @override
  String get verifyEmailSendNewCode => 'Envoyer un nouveau code';

  @override
  String get verifyEmailCodeSent =>
      'Un nouveau code est en route. Vérifie ta boîte de réception et tes spams.';

  @override
  String get loginOrWithEmail => 'ou avec une adresse e-mail';

  @override
  String get loginGoogleFailed =>
      'La connexion avec Google n\'a pas fonctionné. Réessaie.';

  @override
  String get loginAppleFailed =>
      'La connexion avec Apple n\'a pas fonctionné. Réessaie.';

  @override
  String get loginHelpUseGoogle =>
      'Inscrit avec Google ? Utilise le bouton Google ci-dessus.';

  @override
  String get loginHelpUseGoogleOrApple =>
      'Inscrit avec Google ou Apple ? Utilise ce bouton ci-dessus.';

  @override
  String get loginHelpCreateAccount => 'Pas encore de compte ? Crée-en un';

  @override
  String get loginHelpResetPassword => 'Mot de passe oublié ? Réinitialise-le';

  @override
  String get inviteCardTitle => 'Connecte ton enfant';

  @override
  String get inviteCardBody =>
      'Ton enfant saisit ses notes dans sa propre app et tu les vois ici. Envoie-lui une invitation, cela prend une minute.';

  @override
  String get inviteCardButton => 'Inviter mon enfant';

  @override
  String get inviteDialogHint =>
      'Laisse ton enfant scanner ce code dans son app ou envoie-lui le lien.';

  @override
  String get inviteShareButton => 'Envoyer l\'invitation';

  @override
  String get inviteCopyLink => 'Copier le lien';

  @override
  String get inviteLinkCopied => 'Lien copié';

  @override
  String get inviteShareSubject => 'Invitation à Bonifatus';

  @override
  String inviteShareMessage(String url, String code) {
    return 'Rejoins-moi sur Bonifatus ! Ouvre $url ou saisis le code $code dans l’app Bonifatus. Le code ne fonctionne qu’une fois et reste valable 7 jours.';
  }

  @override
  String inviteValidUntil(String date) {
    return 'Usage unique · valable jusqu’au $date';
  }

  @override
  String get inviteRevoke => 'Révoquer le code';

  @override
  String get inviteRevoked =>
      'Code révoqué. L’ancien code et le lien ne fonctionnent plus.';

  @override
  String get inviteRevokeFailed =>
      'Le code n’a pas pu être révoqué. Veuillez réessayer.';

  @override
  String get inviteNewCode => 'Créer un nouveau code';

  @override
  String get settingsEnterInviteCode => 'Saisir le code';

  @override
  String get settingsEnterInviteCodeTitle => 'Saisis le code de tes parents';

  @override
  String get settingsEnterInviteCodeHint =>
      'Tape le code de l’invitation de tes parents, par exemple ABCDE-12345.';

  @override
  String get settingsInviteCodeLabel => 'Code d’invitation';

  @override
  String get settingsInviteCodeIncomplete =>
      'Le code comporte 10 lettres et chiffres.';

  @override
  String get settingsConnectButton => 'Connecter';

  @override
  String get redeemErrorInvalid =>
      'Ce code n’existe pas. Vérifie-le et réessaie.';

  @override
  String get redeemErrorUsed =>
      'Ce code a déjà été utilisé. Demande un nouveau code à tes parents.';

  @override
  String get redeemErrorRevoked =>
      'Tes parents ont annulé ce code. Demande-en un nouveau.';

  @override
  String get redeemErrorExpired =>
      'Ce code a expiré. Demande un nouveau code à tes parents.';

  @override
  String redeemErrorRateLimited(int minutes) {
    return 'Trop de codes erronés. Réessaie dans $minutes min.';
  }

  @override
  String get redeemErrorBusy => 'Réessaie dans un instant.';

  @override
  String get redeemErrorGeneric =>
      'Connexion impossible. Vérifie ta connexion internet et réessaie.';

  @override
  String get settingsDeleteAccountEmailLabel => 'Ton adresse e-mail';

  @override
  String get settingsDeleteAccountEmailHint =>
      'Tu te connectes avec Google ou Apple. Saisis ton adresse e-mail pour confirmer.';

  @override
  String get settingsDeleteAccountWrongPassword => 'Mot de passe incorrect.';

  @override
  String get settingsDeleteAccountEmailMismatch =>
      'L’adresse e-mail ne correspond pas à ce compte.';

  @override
  String get settingsDeleteAccountError =>
      'Le compte n’a pas pu être supprimé. Réessaie.';

  @override
  String get trialHomeTitle => 'Bienvenue sur Bonifatus';

  @override
  String get trialCardTitle => 'Essai sans compte';

  @override
  String get trialCardBody =>
      'Tes notes restent uniquement sur ce téléphone. Avec un compte gratuit, elles sont sauvegardées et tu peux connecter ta famille.';

  @override
  String get trialCreateAccount => 'Créer un compte gratuit';

  @override
  String get trialSignIn => 'J\'ai déjà un compte';

  @override
  String get trialContinueWithout => 'Continuer sans compte';

  @override
  String get trialSavedOnDevice =>
      'Enregistré sur ce téléphone. Crée un compte pour le garder en sécurité et le partager avec ta famille.';

  @override
  String get trialConnectNeedsAccount =>
      'Pour te connecter avec tes parents, il faut un compte gratuit – avec Google, ça prend quelques secondes.';

  @override
  String get getStartedEnterReportCard => 'Saisir le bulletin';

  @override
  String trialMovedToAccount(int count) {
    String _temp0 = intl.Intl.pluralLogic(
      count,
      locale: localeName,
      other: '$count éléments de ce téléphone ont été ajoutés à ton compte.',
      one: '1 élément de ce téléphone a été ajouté à ton compte.',
    );
    return '$_temp0';
  }
}
