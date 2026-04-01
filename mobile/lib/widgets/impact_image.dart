import 'package:flutter/material.dart';

class ImpactImage extends StatelessWidget {
  const ImpactImage({super.key});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 24),
      child: ClipRRect(
        borderRadius: BorderRadius.circular(40),
        child: AspectRatio(
          aspectRatio: 4 / 5,
          child: Stack(
            fit: StackFit.expand,
            children: [
              Image.network(
                'https://lh3.googleusercontent.com/aida-public/AB6AXuDDj_lLPl0rNOTwmGR1j3VwpbR0IxIbaJZ3IUT19Z5IDxbiSXswdm8ODk_SWAqpvZ16M-0Lx8SN9RauyvBGQPDvBhevTXg0iq7JJI2aCw0m6Uc0QHuR1v4lO1b9PGpb26LwNvxUN_dO4wvX4oymgvdTf3AdY8GoWBd6FxaxApO-s8cYXQE3Y32WtODYocQA9CRDyRFXEnZNQYCxr1nPBDqEZ_d1QM483FwPC71rLwKxTu7Euwl_qFmVQyOrlfq6DyXUh5c67L8a6dYV',
                fit: BoxFit.cover,
                loadingBuilder: (context, child, progress) {
                  if (progress == null) return child;
                  return Container(
                    color: const Color(0xFFEFEEEB),
                    child: const Center(
                      child: CircularProgressIndicator(
                        color: Color(0xFF865300),
                        strokeWidth: 2,
                      ),
                    ),
                  );
                },
                errorBuilder: (context, error, stack) => Container(
                  color: const Color(0xFFEFEEEB),
                  child: const Icon(Icons.image_not_supported_outlined,
                      size: 48, color: Color(0xFF867462)),
                ),
              ),
              Container(
                decoration: const BoxDecoration(
                  gradient: LinearGradient(
                    begin: Alignment.bottomCenter,
                    end: Alignment.topCenter,
                    colors: [
                      Color(0x99000000),
                      Colors.transparent,
                    ],
                    stops: [0.0, 0.5],
                  ),
                ),
              ),
              Positioned(
                left: 40,
                right: 40,
                bottom: 40,
                child: Text(
                  'Your morning coffee could fund a week of education.',
                  style: TextStyle(
                    fontFamily: 'PlusJakartaSans',
                    fontWeight: FontWeight.w700,
                    fontSize: 24,
                    color: Colors.white,
                    height: 1.3,
                  ),
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
