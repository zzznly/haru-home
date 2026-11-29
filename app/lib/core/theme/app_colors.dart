import 'package:flutter/material.dart';

/// Figma 변수(색)를 그대로 옮긴 토큰. 화면에서는 이 값만 쓴다.
abstract final class AppColors {
  // brand
  static const brandPrimary = Color(0xFF2E6B4F);
  static const brandSoft = Color(0xFFE4F2EA);

  // ink (글자 · 아이콘)
  static const inkPrimary = Color(0xFF1E2622);
  static const inkSecondary = Color(0xFF5F6B65);
  static const inkTertiary = Color(0xFF98A39D);
  static const inkInverse = Color(0xFFFFFFFF);

  // bg
  static const bgCanvas = Color(0xFFFBFAF7);
  static const bgSurface = Color(0xFFFFFFFF);
  static const bgSubtle = Color(0xFFF3F2ED);

  // border
  static const borderDefault = Color(0xFFECEAE4);

  // ai (비서)
  static const aiPrimary = Color(0xFF8A5A8F);
  static const aiSoft = Color(0xFFF3E9F4);

  // member
  static const memberA = Color(0xFF3F7D5E);
  static const memberASoft = Color(0xFFDDEDE3);
  static const memberB = Color(0xFFE07A5F);
  static const memberBSoft = Color(0xFFFBE5DD);
}

/// 멤버 색 한 쌍(진한 색 · 옅은 배경색).
enum MemberTone {
  a(AppColors.memberA, AppColors.memberASoft),
  b(AppColors.memberB, AppColors.memberBSoft);

  const MemberTone(this.color, this.soft);

  final Color color;
  final Color soft;
}
