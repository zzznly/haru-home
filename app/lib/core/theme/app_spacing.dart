import 'package:flutter/widgets.dart';

/// 간격 토큰 (Figma 시안의 gap · padding 값).
abstract final class AppSpacing {
  static const double xxs = 2;
  static const double xs = 4;
  static const double sm = 8;
  static const double md = 12;
  static const double lg = 14;
  static const double xl = 16;
  static const double xxl = 20;
  static const double xxxl = 24;

  /// 화면 좌우 여백.
  static const screen = EdgeInsets.symmetric(horizontal: xxl);
}

/// 모서리 반경 토큰.
abstract final class AppRadius {
  static const double chip = 8;
  static const double field = 12;
  static const double button = 14;
  static const double tile = 16;
  static const double card = 20;
  static const double cardLarge = 24;
  static const double pill = 999;
}
