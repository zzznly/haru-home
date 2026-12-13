import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, colors, spacing, typography } from '@/core/theme';
import { BrandLogo } from '@/features/auth/components/brand-logo';
import { CategoryTags } from '@/features/auth/components/category-tags';
import { FamilyIllustration } from '@/features/auth/components/family-illustration';

/** I-1 온보딩 · 시작. */
export default function OnboardingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.hero}>
        <BrandLogo />
        <Text style={typography.hero}>{'우리 집 할 일,\n이제 공평하게 나눠요'}</Text>
        <Text style={styles.lead}>말로 던지면 AI가 정리하고, 누가 얼마나 했는지 실시간으로 보여요.</Text>
        <View style={styles.illustration}>
          <FamilyIllustration />
          <View style={styles.tags}>
            <CategoryTags />
          </View>
        </View>
      </View>

      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom + spacing.sm, 40) }]}>
        <Button label="시작하기" onPress={() => router.push('/login')} />
        <View style={styles.loginRow}>
          <Text style={styles.loginHint}>이미 계정이 있으신가요?</Text>
          <Pressable accessibilityRole="link" hitSlop={spacing.sm} onPress={() => router.push('/login')}>
            <Text style={styles.loginLink}>로그인</Text>
          </Pressable>
        </View>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.dotActive]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bgSurface },
  hero: {
    flex: 1,
    gap: spacing.lg,
    paddingHorizontal: 28,
    paddingTop: 28,
    paddingBottom: 32,
  },
  lead: { ...typography.body, color: colors.inkSecondary },
  illustration: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  tags: { paddingTop: 18 },
  sheet: {
    gap: spacing.md,
    paddingHorizontal: spacing.xxxl,
    paddingTop: spacing.md,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingTop: 6,
    paddingBottom: spacing.xs,
  },
  loginHint: { ...typography.label, fontWeight: '400' },
  loginLink: { ...typography.labelStrong, color: colors.brandPrimary },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    paddingTop: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.borderDefault,
  },
  dotActive: { width: 18, backgroundColor: colors.brandPrimary },
});
