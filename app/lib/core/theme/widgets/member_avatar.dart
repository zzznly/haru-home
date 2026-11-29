import 'package:flutter/widgets.dart';

import '../app_colors.dart';
import '../app_text_styles.dart';

/// Figma `Avatar`. 멤버 이름의 첫 글자를 멤버 색 원 안에 그린다.
class MemberAvatar extends StatelessWidget {
  const MemberAvatar({
    super.key,
    required this.name,
    required this.tone,
    this.size = 28,
    this.outlined = false,
  });

  final String name;
  final MemberTone tone;

  /// 시안에서 쓰는 크기: 24 · 28 · 32.
  final double size;

  /// 겹쳐 놓을 때 쓰는 바탕색 테두리.
  final bool outlined;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: size,
      height: size,
      alignment: Alignment.center,
      decoration: BoxDecoration(
        color: tone.soft,
        shape: BoxShape.circle,
        border: outlined
            ? Border.all(color: AppColors.bgCanvas, width: 2)
            : null,
      ),
      child: Text(
        name.isEmpty ? '' : name.characters.first,
        style: AppTextStyles.labelStrong.copyWith(
          color: tone.color,
          fontSize: (size * 0.42).roundToDouble(),
        ),
      ),
    );
  }
}
