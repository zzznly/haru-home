import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, type TextStyle, type ViewStyle } from 'react-native';

import { colors } from '../colors';
import { radius, spacing } from '../spacing';
import { typography } from '../typography';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'kakao';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  /** 라벨 왼쪽에 놓는 아이콘. */
  icon?: ReactNode;
  disabled?: boolean;
  /** true 면 가로를 꽉 채운다. */
  expand?: boolean;
};

/**
 * Figma `Button`. primary / secondary 는 공통 타입이고,
 * outline(이메일) · kakao 는 로그인 화면의 버튼이다. 다른 타입은 쓰는 화면이 생길 때 추가한다.
 */
export function Button({ label, onPress, variant = 'primary', icon, disabled = false, expand = true }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        containerStyles[variant],
        expand && styles.expand,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      {icon}
      <Text style={[typography.button, labelStyles[variant], disabled && styles.disabledLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingHorizontal: 22,
    paddingVertical: spacing.xl,
    borderRadius: radius.button,
  },
  expand: { alignSelf: 'stretch' },
  disabled: { backgroundColor: colors.bgSubtle, borderWidth: 0 },
  pressed: { opacity: 0.85 },
  disabledLabel: { color: colors.inkTertiary },
});

const containerStyles = StyleSheet.create<Record<ButtonVariant, ViewStyle>>({
  primary: { backgroundColor: colors.brandPrimary },
  secondary: { backgroundColor: colors.bgSubtle },
  outline: {
    backgroundColor: colors.bgSurface,
    borderWidth: 1,
    borderColor: colors.borderDefault,
    // 테두리 두께만큼 줄여 다른 버튼과 높이를 맞춘다.
    paddingVertical: spacing.xl - 1,
  },
  kakao: { backgroundColor: colors.kakao },
});

const labelStyles = StyleSheet.create<Record<ButtonVariant, TextStyle>>({
  primary: { color: colors.inkInverse },
  secondary: {},
  outline: {},
  kakao: { color: colors.kakaoInk },
});
