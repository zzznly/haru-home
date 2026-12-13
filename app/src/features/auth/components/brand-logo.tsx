import { Image } from 'expo-image';
import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/core/theme';

type BrandLogoProps = {
  /** true 면 로고를 옅은 초록 타일 위에 올린다 (로그인 화면). */
  tile?: boolean;
};

/** 로고 마크 + HaruHome 워드마크. */
export function BrandLogo({ tile = false }: BrandLogoProps) {
  const mark = <Image source={require('@/assets/images/logo-mark.svg')} style={styles.mark} />;
  return (
    <View style={[styles.row, tile && styles.rowWithTile]} accessible accessibilityLabel="HaruHome">
      {tile ? <View style={styles.tile}>{mark}</View> : mark}
      <Text style={typography.wordmark}>
        <Text style={styles.haru}>Haru</Text>Home
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  rowWithTile: { gap: 10 },
  mark: { width: 28, height: 28 },
  tile: {
    width: 44,
    height: 44,
    borderRadius: radius.button,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brandSoft,
  },
  haru: { color: colors.brandPrimary },
});
