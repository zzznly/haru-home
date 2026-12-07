import { Pressable, StyleSheet, Text } from 'react-native';

import { colors } from '../colors';
import { radius, spacing } from '../spacing';
import { typography } from '../typography';

type ButtonVariant = 'primary' | 'secondary';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  /** true 면 가로를 꽉 채운다. */
  expand?: boolean;
};

/** Figma `Button` (Primary / Secondary). 다른 타입은 쓰는 화면이 생길 때 추가한다. */
export function Button({ label, onPress, variant = 'primary', disabled = false, expand = true }: ButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        variant === 'primary' ? styles.primary : styles.secondary,
        expand && styles.expand,
        disabled && styles.disabled,
        pressed && styles.pressed,
      ]}>
      <Text
        style={[
          typography.button,
          variant === 'primary' && styles.primaryLabel,
          disabled && styles.disabledLabel,
        ]}>
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: spacing.xl,
    borderRadius: radius.button,
  },
  expand: { alignSelf: 'stretch' },
  primary: { backgroundColor: colors.brandPrimary },
  secondary: { backgroundColor: colors.bgSubtle },
  disabled: { backgroundColor: colors.bgSubtle },
  pressed: { opacity: 0.85 },
  primaryLabel: { color: colors.inkInverse },
  disabledLabel: { color: colors.inkTertiary },
});
