import 'dart:convert';
import 'package:http/http.dart' as http;

void main() async {
  final apiKey = 'AIzaSyDe3t3Ne7BcMMZfvhSkMFzClAARca5yupw';
  final url = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=$apiKey';
  
  final res = await http.post(
    Uri.parse(url),
    headers: {'Content-Type': 'application/json'},
    body: jsonEncode({
      'contents': [{'parts': [{'text': 'Hello'}]}]
    }),
  );
  
  print('Status: ${res.statusCode}');
  print('Body: ${res.body}');
}
