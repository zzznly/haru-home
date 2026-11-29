import 'package:flutter/material.dart';

import 'core/router/app_router.dart';
import 'core/theme/theme.dart';

class HaruHomeApp extends StatefulWidget {
  const HaruHomeApp({super.key});

  @override
  State<HaruHomeApp> createState() => _HaruHomeAppState();
}

class _HaruHomeAppState extends State<HaruHomeApp> {
  late final _router = createRouter();

  @override
  void dispose() {
    _router.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp.router(
      title: 'HaruHome',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.light,
      routerConfig: _router,
    );
  }
}
