import 'package:flutter/material.dart';

import '../app_colors.dart';
import '../app_spacing.dart';
import '../app_text_styles.dart';

enum AppButtonType { primary, secondary }

/// Figma `Button` (Primary / Secondary). 다른 타입은 쓰는 화면이 생길 때 추가한다.
class AppButton extends StatelessWidget {
  const AppButton({
    super.key,
    required this.label,
    required this.onPressed,
    this.type = AppButtonType.primary,
    this.expand = true,
  });

  final String label;
  final VoidCallback? onPressed;
  final AppButtonType type;

  /// true 면 가로를 꽉 채운다.
  final bool expand;

  @override
  Widget build(BuildContext context) {
    final (background, foreground) = switch (type) {
      AppButtonType.primary => (AppColors.brandPrimary, AppColors.inkInverse),
      AppButtonType.secondary => (AppColors.bgSubtle, AppColors.inkPrimary),
    };

    return SizedBox(
      width: expand ? double.infinity : null,
      child: FilledButton(
        onPressed: onPressed,
        style: FilledButton.styleFrom(
          backgroundColor: background,
          foregroundColor: foreground,
          disabledBackgroundColor: AppColors.bgSubtle,
          disabledForegroundColor: AppColors.inkTertiary,
          padding: const EdgeInsets.symmetric(
            horizontal: 22,
            vertical: AppSpacing.xl,
          ),
          shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(AppRadius.button),
          ),
          textStyle: AppTextStyles.button,
          elevation: 0,
        ),
        child: Text(label),
      ),
    );
  }
}
