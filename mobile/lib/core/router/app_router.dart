import 'package:firebase_analytics/firebase_analytics.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:go_router/go_router.dart';
import '../../features/auth/providers/auth_provider.dart';
import '../providers/onboarding_provider.dart';
import '../usage/usage_service.dart';
import '../../features/auth/screens/splash_screen.dart';
import '../../features/auth/screens/onboarding_screen.dart';
import '../../features/auth/screens/login_screen.dart';
import '../../features/auth/screens/register_screen.dart';
import '../../features/auth/screens/forgot_password_screen.dart';
import '../../features/auth/screens/verify_email_screen.dart';
import '../../features/auth/screens/google_profile_screen.dart';
import '../../features/student/dashboard/student_dashboard_screen.dart';
import '../../features/student/notes/screens/notes_screen.dart';
import '../../features/student/notes/screens/capture_screen.dart';
import '../../features/student/notes/screens/note_detail_screen.dart';
import '../../features/student/notes/screens/cycle_summary_screen.dart';
import '../../features/student/calculator/screens/calculator_screen.dart';
import '../../features/student/results/screens/results_screen.dart';
import '../../features/student/results/screens/term_detail_screen.dart';
import '../../features/student/insights/student_insights_screen.dart';
import '../../features/student/settings/screens/student_settings_screen.dart';
import '../../features/parent/dashboard/parent_dashboard_screen.dart';
import '../../features/parent/children/screens/children_screen.dart';
import '../../features/parent/children/screens/child_detail_screen.dart';
import '../../features/parent/settle/screens/settle_screen.dart';
import '../../features/parent/insights/parent_insights_screen.dart';
import '../../features/parent/settings/screens/parent_settings_screen.dart';
import '../shells/student_shell.dart';
import '../shells/parent_shell.dart';

/// Set when a session ends on this device (logout, inactivity, account deletion):
/// the next screen is the login screen, not trial mode. Cleared by "Continue
/// without an account" on the login screen and by the next sign-in.
class SessionEndFlag {
  bool signedOut = false;
}

final sessionEndFlagProvider = Provider<SessionEndFlag>((ref) => SessionEndFlag());

/// App links (B8b): `https://bonifatus.com/{locale}/app/{action}`. Android and iOS hand
/// the path to the router; the same URL without the app is a web page with the store
/// links (app/[locale]/app/[action] on the website).
final _appLink = RegExp(r'^/[a-z]{2}/app/([a-z-]+)/?$');

/// Where an app link leads. "zeugnis-eintragen": the calculator for a child or in
/// trial mode; parents enter no grades themselves and land on their home.
String appLinkTarget(String action, {required bool parent}) {
  if (parent) return '/parent/home';
  switch (action) {
    case 'zeugnis-eintragen':
      return '/student/calculator';
    default:
      return '/student/home';
  }
}

final appRouterProvider = Provider<GoRouter>((ref) {
  final listenable = _AuthListenable(ref);
  final sessionEnd = ref.read(sessionEndFlagProvider);
  // An app link that arrives while the session is still being restored waits here.
  String? pendingLink;
  // Set once the session restored at app start has resolved.
  var restored = false;

  final router = GoRouter(
    initialLocation: '/splash',
    refreshListenable: listenable,
    observers: [FirebaseAnalyticsObserver(analytics: FirebaseAnalytics.instance)],
    redirect: (context, state) {
      final authState = ref.read(authStateNotifierProvider);
      final loc = state.matchedLocation;
      final link = _appLink.firstMatch(state.uri.path);

      // Hold at splash only while the session is restored at app start — prevents the
      // login screen from mounting (and showing the biometric button) before auth
      // resolves. Later loading phases are sign-in submissions: never navigate then, or
      // the login screen (pushed over the trial home, B12) is destroyed before it can
      // show the error of a failed request.
      if (authState.isLoading) {
        if (link != null) {
          pendingLink = link.group(1);
          return restored ? null : '/splash';
        }
        if (restored) return null;
        final isAuthOrSplash = loc == '/splash' || loc.startsWith('/auth') || loc == '/onboarding';
        return isAuthOrSplash ? null : '/splash';
      }
      restored = true;

      final isAuthenticated = authState.value?.isAuthenticated ?? false;
      final role = authState.value?.role ?? 'child';
      final home = role == 'parent' ? '/parent/home' : '/student/home';
      final hasSeen = ref.read(hasSeenOnboardingProvider);
      final isAuthRoute = loc.startsWith('/auth') || loc == '/onboarding' || loc == '/splash';
      if (isAuthenticated) sessionEnd.signedOut = false;

      // App link: straight to its screen, signed in or in trial mode.
      final action = link?.group(1) ?? pendingLink;
      if (action != null) {
        pendingLink = null;
        sessionEnd.signedOut = false;
        UsageService.instance.track('deep_link_open', props: {'source': action});
        return appLinkTarget(action, parent: isAuthenticated && role == 'parent');
      }

      // Once auth is resolved, always leave the splash screen immediately.
      if (loc == '/splash') {
        if (isAuthenticated) return home;
        // Without an account the app opens in trial mode (B12); first launch shows
        // the short walkthrough first.
        return hasSeen ? '/student/home' : '/onboarding';
      }

      if (!isAuthenticated) {
        // Right after a session ended here: the login screen, so the next person
        // doesn't land in someone's trial data by accident.
        if (sessionEnd.signedOut && !isAuthRoute) return '/auth/login';
        // Trial mode: the student area works on the device; the parent area needs an account.
        if (loc.startsWith('/student')) return null;
        if (!isAuthRoute) return '/student/home';
        if (loc == '/onboarding' && hasSeen) return '/student/home';
        return null;
      }

      // Authenticated user landing on an auth/onboarding screen → go home
      if (isAuthRoute) return home;
      return null;
    },
    routes: [
      GoRoute(path: '/splash', builder: (_, __) => const SplashScreen()),
      // App links are resolved in redirect above; this route only makes the path known.
      GoRoute(path: '/:locale/app/:action', builder: (_, __) => const SplashScreen()),
      GoRoute(path: '/onboarding', builder: (_, __) => const OnboardingScreen()),
      GoRoute(path: '/student/notes/capture', builder: (_, __) => const CaptureScreen()),
      GoRoute(path: '/auth/login', builder: (_, __) => const LoginScreen()),
      GoRoute(
        path: '/auth/google-profile',
        builder: (_, state) {
          final data = state.extra as Map<String, String>;
          return GoogleProfileScreen(
            idToken: data['idToken']!,
            name: data['name']!,
            email: data['email']!,
            initialRole: data['role'],
          );
        },
      ),
      GoRoute(
        path: '/auth/apple-profile',
        builder: (_, state) {
          final data = state.extra as Map<String, String>;
          return GoogleProfileScreen(
            idToken: '',
            isApple: true,
            identityToken: data['identityToken']!,
            name: data['name']!,
            email: data['email']!,
            initialRole: data['role'],
          );
        },
      ),
      GoRoute(path: '/auth/register', builder: (_, __) => const RegisterScreen()),
      GoRoute(path: '/auth/forgot-password', builder: (_, __) => const ForgotPasswordScreen()),
      GoRoute(
        path: '/auth/verify-email',
        builder: (_, state) => VerifyEmailScreen(
          userId: state.uri.queryParameters['userId'] ?? '',
          email: state.uri.queryParameters['email'] ?? '',
          purpose: state.uri.queryParameters['purpose'] ?? 'email_verification',
          sendCodeOnOpen: state.uri.queryParameters['resend'] == '1',
        ),
      ),

      ShellRoute(
        builder: (_, __, child) => StudentShell(child: child),
        routes: [
          GoRoute(path: '/student/home', builder: (_, __) => const StudentDashboardScreen()),
          GoRoute(
            path: '/student/notes',
            builder: (_, __) => const NotesScreen(),
            routes: [
              GoRoute(
                path: 'detail/:id',
                builder: (_, state) => NoteDetailScreen(noteId: state.pathParameters['id']!),
              ),
              GoRoute(
                path: 'cycle/:id',
                builder: (_, state) => CycleSummaryScreen(cycleId: state.pathParameters['id']!),
              ),
            ],
          ),
          GoRoute(path: '/student/calculator', builder: (_, __) => const CalculatorScreen()),
          GoRoute(
            path: '/student/results',
            builder: (_, __) => const ResultsScreen(),
            routes: [
              GoRoute(
                path: ':id',
                builder: (_, state) => TermDetailScreen(termId: state.pathParameters['id']!),
              ),
            ],
          ),
          GoRoute(path: '/student/insights', builder: (_, __) => const StudentInsightsScreen()),
          GoRoute(
            path: '/student/settings',
            builder: (_, state) {
              final extra = state.extra;
              final openSchool = extra is Map && extra['open'] == 'school';
              return StudentSettingsScreen(autoOpenSchool: openSchool);
            },
          ),
        ],
      ),

      ShellRoute(
        builder: (_, __, child) => ParentShell(child: child),
        routes: [
          GoRoute(path: '/parent/home', builder: (_, __) => const ParentDashboardScreen()),
          GoRoute(
            path: '/parent/children',
            builder: (_, __) => const ChildrenScreen(),
            routes: [
              GoRoute(
                path: ':id',
                builder: (_, state) => ChildDetailScreen(childId: state.pathParameters['id']!),
              ),
            ],
          ),
          GoRoute(path: '/parent/settle', builder: (_, __) => const SettleScreen()),
          GoRoute(path: '/parent/rewards', redirect: (_, __) => '/parent/settle'),
          GoRoute(path: '/parent/insights', builder: (_, __) => const ParentInsightsScreen()),
          GoRoute(path: '/parent/settings', builder: (_, __) => const ParentSettingsScreen()),
        ],
      ),
    ],
  );

  // First-party screen statistics: the route template (/student/notes/:id),
  // never the concrete path, so ids never leave the device.
  void reportScreen() {
    // router.state is the top-most route, including screens opened with push().
    if (router.routerDelegate.currentConfiguration.isEmpty) return;
    final template = router.state.fullPath ?? router.routerDelegate.currentConfiguration.fullPath;
    UsageService.instance.screenView(template);
  }

  router.routerDelegate.addListener(reportScreen);
  ref.onDispose(() => router.routerDelegate.removeListener(reportScreen));
  return router;
});

class _AuthListenable extends ChangeNotifier {
  _AuthListenable(Ref ref) {
    ref.listen(authStateNotifierProvider, (prev, next) {
      final wasIn = prev?.value?.isAuthenticated ?? false;
      final isIn = next.value?.isAuthenticated ?? false;
      if (wasIn && !isIn && !next.isLoading) ref.read(sessionEndFlagProvider).signedOut = true;
      notifyListeners();
    });
  }
}
