import 'package:flutter/widgets.dart';

import '../app_colors.dart';
import '../app_spacing.dart';
import '../app_text_styles.dart';

/// Figma `Chip`. [tone] 을 주면 멤버 색, 없으면 Neutral.
class AppChip extends StatelessWidget {
  const AppChip({super.key, required this.label, this.tone});

  final String label;
  final MemberTone? tone;

  @override
  Widget build(BuildContext context) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
      decoration: BoxDecoration(
        color: tone?.soft ?? AppColors.bgSubtle,
        borderRadius: BorderRadius.circular(AppRadius.chip),
      ),
      child: Text(
        label,
        style: AppTextStyles.captionStrong.copyWith(color: tone?.color),
      ),
    );
  }
}
