import 'package:flutter/widgets.dart';

import 'app_colors.dart';

/// 글자 토큰. 시안은 Noto Sans KR(본문) · Inter(큰 숫자)를 쓴다.
/// 폰트 파일은 아직 번들하지 않았다 — 추가하면 [_family] / [_numberFamily] 만 채우면 된다.
abstract final class AppTextStyles {
  static const String? _family = null;
  static const String? _numberFamily = null;

  static const _base = TextStyle(
    fontFamily: _family,
    height: 1.4,
    color: AppColors.inkPrimary,
    letterSpacing: 0,
  );

  static final display = _base.copyWith(
    fontSize: 26,
    height: 1.3,
    fontWeight: FontWeight.w700,
  );
  static final headline = _base.copyWith(
    fontSize: 22,
    fontWeight: FontWeight.w700,
  );
  static final title = _base.copyWith(
    fontSize: 20,
    fontWeight: FontWeight.w700,
  );
  static final appBarTitle = _base.copyWith(
    fontSize: 17,
    fontWeight: FontWeight.w700,
  );
  static final button = _base.copyWith(
    fontSize: 16,
    fontWeight: FontWeight.w700,
  );
  static final section = _base.copyWith(
    fontSize: 15,
    fontWeight: FontWeight.w700,
  );
  static final bodyStrong = _base.copyWith(
    fontSize: 15,
    fontWeight: FontWeight.w500,
  );
  static final body = _base.copyWith(fontSize: 15, fontWeight: FontWeight.w400);
  static final description = _base.copyWith(
    fontSize: 14,
    fontWeight: FontWeight.w400,
    color: AppColors.inkSecondary,
  );
  static final label = _base.copyWith(
    fontSize: 13,
    fontWeight: FontWeight.w500,
    color: AppColors.inkSecondary,
  );
  static final labelStrong = _base.copyWith(
    fontSize: 13,
    fontWeight: FontWeight.w700,
  );
  static final caption = _base.copyWith(
    fontSize: 12,
    fontWeight: FontWeight.w400,
    color: AppColors.inkSecondary,
  );
  static final captionStrong = _base.copyWith(
    fontSize: 12,
    fontWeight: FontWeight.w500,
    color: AppColors.inkSecondary,
  );
  static final micro = _base.copyWith(
    fontSize: 11,
    fontWeight: FontWeight.w400,
    color: AppColors.inkSecondary,
  );

  /// 분담 비율 같은 큰 숫자.
  static final number = _base.copyWith(
    fontFamily: _numberFamily,
    fontSize: 44,
    fontWeight: FontWeight.w700,
  );
}
