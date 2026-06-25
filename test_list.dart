import 'package:http/http.dart' as http;

void main() async {
  final apiKey = 'AIzaSyDe3t3Ne7BcMMZfvhSkMFzClAARca5yupw';
  final url = 'https://generativelanguage.googleapis.com/v1beta/models?key=$apiKey';
  final res = await http.get(Uri.parse(url));
  print(res.body);
}
