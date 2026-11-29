import 'package:flutter/widgets.dart';

import '../app_colors.dart';
import '../app_spacing.dart';

/// 흰 바탕 + 옅은 테두리 카드. 시안의 카드는 모두 이 모양이고 반경과 안쪽 여백만 다르다.
class AppCard extends StatelessWidget {
  const AppCard({
    super.key,
    required this.child,
    this.padding = const EdgeInsets.symmetric(
      horizontal: AppSpacing.xxl,
      vertical: 18,
    ),
    this.radius = AppRadius.card,
  });

  final Widget child;
  final EdgeInsetsGeometry padding;
  final double radius;

  @override
  Widget build(BuildContext context) {
    return Container(
      width: double.infinity,
      padding: padding,
      clipBehavior: Clip.antiAlias,
      decoration: BoxDecoration(
        color: AppColors.bgSurface,
        borderRadius: BorderRadius.circular(radius),
        border: Border.all(color: AppColors.borderDefault),
      ),
      child: child,
    );
  }
}
