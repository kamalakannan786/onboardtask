import 'package:flutter/material.dart';

class WhyMatters extends StatelessWidget {
  const WhyMatters({super.key});

  static const _items = [
    _Item(
      icon: Icons.groups_outlined,
      bgColor: Color(0xFFFFDDB9),
      iconColor: Color(0xFF865300),
      title: 'Support Communities',
      description:
          'Direct resources to families in need, ensuring no child goes to bed hungry.',
    ),
    _Item(
      icon: Icons.auto_awesome_outlined,
      bgColor: Color(0xFFFFDBD0),
      iconColor: Color(0xFFAC3509),
      title: 'Make an Impact',
      description:
          'Every contribution translates into tangible change that you can see and track.',
    ),
    _Item(
      icon: Icons.volunteer_activism_outlined,
      bgColor: Color(0xFFEADECC),
      iconColor: Color(0xFF6A6253),
      title: 'Be Part of Change',
      description:
          'Join a global movement of thousands starting their mornings with a purpose.',
    ),
  ];

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 32),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'IMPACT HUB',
            style: TextStyle(
              fontFamily: 'Inter',
              fontWeight: FontWeight.w700,
              fontSize: 12,
              letterSpacing: 3,
              color: const Color(0xFFAC3509),
            ),
          ),
          const SizedBox(height: 8),
          Text(
            'Why this matters',
            style: TextStyle(
              fontFamily: 'PlusJakartaSans',
              fontWeight: FontWeight.w700,
              fontSize: 28,
              color: const Color(0xFF1A1C1A),
            ),
          ),
          const SizedBox(height: 48),
          ..._items.map((item) => Padding(
                padding: const EdgeInsets.only(bottom: 48),
                child: Row(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Container(
                      width: 48,
                      height: 48,
                      decoration: BoxDecoration(
                        color: item.bgColor,
                        borderRadius: BorderRadius.circular(16),
                      ),
                      child: Icon(item.icon, color: item.iconColor, size: 24),
                    ),
                    const SizedBox(width: 24),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            item.title,
                            style: const TextStyle(
                              fontFamily: 'PlusJakartaSans',
                              fontWeight: FontWeight.w700,
                              fontSize: 20,
                              color: Color(0xFF1A1C1A),
                            ),
                          ),
                          const SizedBox(height: 8),
                          Text(
                            item.description,
                            style: TextStyle(
                              fontFamily: 'Inter',
                              fontSize: 14,
                              color: const Color(0xFF534434),
                              height: 1.6,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ],
                ),
              )),
        ],
      ),
    );
  }
}

class _Item {
  final IconData icon;
  final Color bgColor;
  final Color iconColor;
  final String title;
  final String description;

  const _Item({
    required this.icon,
    required this.bgColor,
    required this.iconColor,
    required this.title,
    required this.description,
  });
}
