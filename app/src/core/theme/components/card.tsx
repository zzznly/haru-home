import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colors } from '../colors';
import { radius, spacing } from '../spacing';

type CardProps = {
  children: ReactNode;
  /** 안쪽 여백이나 반경을 바꿀 때. */
  style?: StyleProp<ViewStyle>;
};

/** 흰 바탕 + 옅은 테두리 카드. 시안의 카드는 모두 이 모양이고 반경과 안쪽 여백만 다르다. */
export function Card({ children, style }: CardProps) {
  return <View style={[styles.card, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    alignSelf: 'stretch',
    paddingHorizontal: spacing.xxl,
    paddingVertical: 18,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.borderDefault,
    backgroundColor: colors.bgSurface,
    overflow: 'hidden',
  },
});
