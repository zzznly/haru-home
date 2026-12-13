import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, ScreenHeader, colors, spacing, typography } from '@/core/theme';
import { TermsAgreementList } from '@/features/auth/components/terms-agreement-list';
import { useTermsAgreements } from '@/features/auth/hooks/use-terms-agreements';

/**
 * L-1 약관 동의 · 필수/선택 · 만 14세 확인 · AI 처리 위탁 고지.
 * 지금은 화면만 있다. 동의 기록 저장(`POST /me/terms-agreements`)은 서버 API 가 생기면 붙인다.
 */
export default function TermsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const agreements = useTermsAgreements();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader onBack={() => router.back()} />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={typography.headline}>{'HaruHome을 시작하려면\n약관에 동의해 주세요'}</Text>
        <TermsAgreementList
          checked={agreements.checked}
          allChecked={agreements.allChecked}
          onToggle={agreements.toggle}
          onToggleAll={agreements.toggleAll}
        />
        <Text style={styles.footnote}>
          만 14세 미만은 보호자 동의가 필요해 지금은 가입할 수 없어요. 선택 항목은 설정에서 언제든 바꿀 수 있어요.
        </Text>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, spacing.md) }]}>
        <Button
          label="동의하고 시작하기"
          disabled={!agreements.requiredChecked}
          onPress={() => router.replace('/household')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bgCanvas },
  content: {
    gap: spacing.lg,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.sm,
    paddingBottom: spacing.md,
  },
  footnote: { ...typography.caption, color: colors.inkTertiary },
  footer: { paddingHorizontal: spacing.xxl, paddingTop: spacing.sm },
});
