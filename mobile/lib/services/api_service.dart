import 'dart:async';
import 'dart:convert';
import 'package:http/http.dart' as http;
import '../models/user_model.dart';

class ApiService {
  static const String _baseUrl = 'http://localhost:8000';

  Future<Map<String, dynamic>> submitUserDetails({
    required String name,
    required String email,
    required String phone,
  }) async {
    final user = UserModel(name: name, email: email, phone: phone);

    final response = await http.post(
      Uri.parse('$_baseUrl/submit'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode(user.toJson()),
    );

    if (response.statusCode == 201) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    } else {
      throw Exception('Submission failed: ${response.body}');
    }
  }

  Future<Map<String, dynamic>> getCampaignStatus() async {
    final response = await http.get(Uri.parse('$_baseUrl/campaign'));
    
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    } else {
      throw Exception('Failed to load campaign');
    }
  }

  Future<Map<String, dynamic>> submitDonation(double amount) async {
    final response = await http.post(
      Uri.parse('$_baseUrl/campaign/donate'),
      headers: {'Content-Type': 'application/json'},
      body: jsonEncode({'amount': amount}),
    );
    
    if (response.statusCode == 200) {
      return jsonDecode(response.body) as Map<String, dynamic>;
    } else {
      throw Exception('Failed to submit donation');
    }
  }
}
