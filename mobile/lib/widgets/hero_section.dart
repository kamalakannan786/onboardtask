import 'package:flutter/material.dart';

class HeroSection extends StatelessWidget {
  const HeroSection({super.key});

  @override
  Widget build(BuildContext context) {
    final double topPadding = MediaQuery.paddingOf(context).top + kToolbarHeight + 24;

    return Container(
      width: double.infinity,
      decoration: const BoxDecoration(
        gradient: LinearGradient(
          begin: Alignment.topCenter,
          end: Alignment.bottomCenter,
          colors: [Color(0xFFFFF3E0), Color(0xFFFAF9F6)],
        ),
      ),
      padding: EdgeInsets.fromLTRB(24, topPadding, 24, 96),
      child: Column(
        children: [
          RichText(
            textAlign: TextAlign.center,
            text: TextSpan(
              children: [
                TextSpan(
                  text: 'Good Morning ',
                  style: TextStyle(
                    fontFamily: 'PlusJakartaSans',
                    fontWeight: FontWeight.w800,
                    fontSize: 48,
                    color: const Color(0xFF1A1C1A),
                    letterSpacing: -1.5,
                    height: 1.1,
                  ),
                ),
                TextSpan(
                  text: '☀️',
                  style: TextStyle(
                    fontSize: 48,
                    color: const Color(0xFFFFA726),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 16),
          Text(
            'Start your day with kindness. Support a meaningful cause.',
            textAlign: TextAlign.center,
            style: TextStyle(
              fontFamily: 'Inter',
              fontSize: 18,
              color: const Color(0xFF534434),
              height: 1.6,
            ),
          ),
        ],
      ),
    );
  }
}
