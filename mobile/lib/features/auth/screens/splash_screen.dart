import 'package:flutter/material.dart';
import '../../../core/theme/brand_colors.dart';

class SplashScreen extends StatelessWidget {
  const SplashScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Theme.of(context).colorScheme.surface,
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Image.asset('assets/images/logo.png', width: 96, height: 96),
            const SizedBox(height: 32),
            CircularProgressIndicator(color: context.brand.accent, strokeWidth: 2),
          ],
        ),
      ),
    );
  }
}
