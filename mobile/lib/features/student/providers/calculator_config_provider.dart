import 'dart:ui' as ui;
import 'package:flutter_riverpod/flutter_riverpod.dart';
import '../../auth/providers/auth_provider.dart';
import '../../../api/services/config_service.dart';
import '../../../core/providers/locale_provider.dart';
import '../../../models/calculator_config.dart';

/// Subjects, grading systems and the bonus formula from the server. A failed load
/// is an error (screens show their error state); there is no offline stand-in,
/// because a guessed formula would show the child a wrong reward.
class CalculatorConfigNotifier extends AsyncNotifier<CalculatorConfig> {
  @override
  Future<CalculatorConfig> build() async {
    ref.watch(currentUserIdProvider);
    final selectedLocale = await ref.watch(localeProvider.future);
    final locale = selectedLocale?.languageCode ??
        (ui.PlatformDispatcher.instance.locales.isNotEmpty
            ? ui.PlatformDispatcher.instance.locales.first.languageCode
            : 'en');
    return ref.read(configServiceProvider).fetchConfig(locale: locale);
  }
}

final calculatorConfigProvider =
    AsyncNotifierProvider<CalculatorConfigNotifier, CalculatorConfig>(
  CalculatorConfigNotifier.new,
);

/// The config for a user-triggered reload. Riverpod keeps a failed load cached, so
/// reading `.future` again would only repeat the old error; a failed config is
/// fetched again here, so pull-to-refresh recovers after the network comes back.
Future<CalculatorConfig> reloadableCalculatorConfig(Ref ref) {
  if (ref.read(calculatorConfigProvider).hasError) {
    ref.invalidate(calculatorConfigProvider);
  }
  return ref.read(calculatorConfigProvider.future);
}
