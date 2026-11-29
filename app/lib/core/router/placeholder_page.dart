import 'package:flutter/material.dart';

import '../theme/theme.dart';

/// 화면을 만들기 전까지 라우트 자리를 채우는 임시 화면. 화면이 생기면 하나씩 교체한다.
class PlaceholderPage extends StatelessWidget {
  const PlaceholderPage({super.key, required this.title});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: SafeArea(
        child: Center(child: Text(title, style: AppTextStyles.title)),
      ),
    );
  }
}
