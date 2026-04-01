import 'dart:ui';
import 'package:flutter/material.dart';
import '../services/api_service.dart';

class DonationBar extends StatefulWidget {
  const DonationBar({super.key});

  @override
  State<DonationBar> createState() => _DonationBarState();
}

class _DonationBarState extends State<DonationBar> {
  final ApiService _apiService = ApiService();
  double _progress = 0.0;
  int _raised = 0;
  String _campaignName = 'MORNING GOAL';
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadCampaign();
  }

  Future<void> _loadCampaign() async {
    try {
      final data = await _apiService.getCampaignStatus();
      _updateCampaignData(data);
    } catch (e) {
      setState(() {
        _campaignName = 'MORNING GOAL';
        _raised = 12450;
        _progress = 12450 / 16600;
        _isLoading = false;
      });
    }
  }

  void _updateCampaignData(Map<String, dynamic> data) {
    setState(() {
      _campaignName = (data['name'] as String).toUpperCase();
      final double raised = data['raised_amount'].toDouble();
      final double target = data['goal_amount'].toDouble();
      _raised = raised.toInt();
      _progress = (raised / target).clamp(0.0, 1.0);
      _isLoading = false;
    });
  }

  Future<void> _handleQuickGive() async {
    try {
      final updatedData = await _apiService.submitDonation(500.0);
      _updateCampaignData(updatedData);
    } catch (e) {
      setState(() {
        _progress = (_progress + 0.05).clamp(0.0, 1.0);
        _raised += 500;
      });
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) return const SizedBox.shrink();

    return Positioned(
      left: 24,
      right: 24,
      bottom: 24,
      child: ClipRRect(
        borderRadius: BorderRadius.circular(9999),
        child: BackdropFilter(
          filter: ImageFilter.blur(sigmaX: 20, sigmaY: 20),
          child: Container(
            padding: const EdgeInsets.fromLTRB(24, 8, 8, 8),
            decoration: BoxDecoration(
              color: Colors.white.withValues(alpha: 0.8),
              borderRadius: BorderRadius.circular(9999),
              border: Border.all(color: Colors.white.withValues(alpha: 0.4)),
              boxShadow: [
                BoxShadow(
                  color: Colors.black.withValues(alpha: 0.1),
                  blurRadius: 50,
                  offset: const Offset(0, 20),
                ),
              ],
            ),
            child: Row(
              children: [
                Expanded(
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        _campaignName,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: TextStyle(
                          fontFamily: 'Inter',
                          fontWeight: FontWeight.w700,
                          fontSize: 10,
                          letterSpacing: 2,
                          color: const Color(0xFFAC3509),
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        '\$$_raised raised',
                        style: TextStyle(
                          fontFamily: 'Inter',
                          fontWeight: FontWeight.w700,
                          fontSize: 14,
                          color: const Color(0xFF1A1C1A),
                        ),
                      ),
                    ],
                  ),
                ),
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    ClipRRect(
                      borderRadius: BorderRadius.circular(9999),
                      child: SizedBox(
                        width: 96,
                        height: 40,
                        child: Stack(
                          children: [
                            Container(
                              decoration: BoxDecoration(
                                color: const Color(0xFFEFEEEB),
                                borderRadius: BorderRadius.circular(9999),
                              ),
                            ),
                            AnimatedFractionallySizedBox(
                              duration: const Duration(milliseconds: 500),
                              curve: Curves.easeOutCubic,
                              widthFactor: _progress,
                              child: Container(
                                decoration: BoxDecoration(
                                  color: const Color(0xFF865300),
                                  borderRadius: BorderRadius.circular(9999),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                    const SizedBox(width: 12),
                    GestureDetector(
                      onTap: _progress >= 1.0 ? null : _handleQuickGive,
                      child: AnimatedContainer(
                        duration: const Duration(milliseconds: 200),
                        width: 40,
                        height: 40,
                        decoration: BoxDecoration(
                          color: _progress >= 1.0
                              ? const Color(0xFFD8C3AE)
                              : const Color(0xFF865300),
                          shape: BoxShape.circle,
                        ),
                        child: Icon(
                          _progress >= 1.0 ? Icons.check : Icons.add,
                          color: Colors.white,
                          size: 20,
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
