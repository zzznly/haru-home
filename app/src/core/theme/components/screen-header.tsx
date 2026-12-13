import { Image } from 'expo-image';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { spacing } from '../spacing';
import { typography } from '../typography';

type ScreenHeaderProps = {
  /** 없으면 뒤로 가기 버튼만 그린다. */
  title?: string;
  onBack: () => void;
};

/** 뒤로 가기 버튼이 있는 화면 머리. 제목은 가운데에 놓인다. */
export function ScreenHeader({ title, onBack }: ScreenHeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="뒤로"
        hitSlop={spacing.xs}
        onPress={onBack}
        style={styles.side}>
        <Image source={require('@/assets/images/icon-chevron-left.svg')} style={styles.icon} />
      </Pressable>
      <Text numberOfLines={1} style={[typography.headerTitle, styles.title]}>
        {title}
      </Text>
      <View style={styles.side} />
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  side: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: { width: 24, height: 24 },
  title: { flex: 1, textAlign: 'center' },
});
