import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'screens/home_screen.dart';
import 'widgets/header.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  SystemChrome.setSystemUIOverlayStyle(
    const SystemUiOverlayStyle(
      statusBarColor: Colors.transparent,
      statusBarIconBrightness: Brightness.dark,
    ),
  );
  runApp(const TannMannApp());
}

class TannMannApp extends StatelessWidget {
  const TannMannApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Tann Mann',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        fontFamily: 'Inter',
        scaffoldBackgroundColor: const Color(0xFFFAF9F6),
        colorScheme: const ColorScheme.light(
          primary: Color(0xFF865300),
          onPrimary: Color(0xFFFFFFFF),
          primaryContainer: Color(0xFFFFA726),
          onPrimaryContainer: Color(0xFF6A4100),
          secondary: Color(0xFF655D4F),
          onSecondary: Color(0xFFFFFFFF),
          secondaryContainer: Color(0xFFEADECC),
          onSecondaryContainer: Color(0xFF6A6253),
          tertiary: Color(0xFFAC3509),
          onTertiary: Color(0xFFFFFFFF),
          tertiaryContainer: Color(0xFFFFA387),
          onTertiaryContainer: Color(0xFF8B2500),
          error: Color(0xFFBA1A1A),
          onError: Color(0xFFFFFFFF),
          surface: Color(0xFFFAF9F6),
          onSurface: Color(0xFF1A1C1A),
          outline: Color(0xFF867462),
          outlineVariant: Color(0xFFD8C3AE),
        ),
        appBarTheme: const AppBarTheme(
          surfaceTintColor: Colors.transparent,
        ),
      ),
      home: const Scaffold(
        extendBodyBehindAppBar: true,
        appBar: AppHeader(),
        body: HomeScreen(),
      ),
    );
  }
}
