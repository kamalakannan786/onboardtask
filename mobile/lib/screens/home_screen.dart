import 'package:flutter/material.dart';
import '../widgets/hero_section.dart';
import '../widgets/user_form_card.dart';
import '../widgets/impact_image.dart';
import '../widgets/why_matters.dart';
import '../widgets/cta_section.dart';
import '../widgets/footer.dart';
import '../widgets/donation_bar.dart';

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Stack(
      children: [
        SingleChildScrollView(
          child: Column(
            children: const [
              HeroSection(),
              UserFormCard(),
              SizedBox(height: 80),
              ImpactImage(),
              SizedBox(height: 96),
              WhyMatters(),
              SizedBox(height: 96),
              CtaSection(),
              SizedBox(height: 80),
              AppFooter(),
              SizedBox(height: 100),
            ],
          ),
        ),
        const DonationBar(),
      ],
    );
  }
}
