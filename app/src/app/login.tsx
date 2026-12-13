import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Alert, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, ScreenHeader, colors, spacing, typography } from '@/core/theme';
import { BrandLogo } from '@/features/auth/components/brand-logo';
import { FamilyIllustration } from '@/features/auth/components/family-illustration';

/**
 * I-2 로그인 · 카카오 / 이메일.
 * 지금은 화면만 있다. 인증 호출 · 토큰 저장 · 로그인 여부에 따른 이동은 서버의 auth API 가 생기면 붙인다.
 */
export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader onBack={() => router.back()} />

      <View style={styles.content}>
        <BrandLogo tile />
        <View style={styles.heading}>
          <Text style={typography.display}>{'반가워요!\n어떻게 시작할까요?'}</Text>
          <Text style={typography.description}>3초면 끝나요. 가족이 보낸 초대 코드는 로그인 후 입력할 수 있어요.</Text>
        </View>
        <View style={styles.illustration}>
          <FamilyIllustration />
        </View>
      </View>

      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom + spacing.sm, 36) }]}>
        <Button
          variant="kakao"
          label="카카오로 시작하기"
          icon={<Image source={require('@/assets/images/auth/icon-kakao.svg')} style={styles.kakaoIcon} />}
          onPress={() => Alert.alert('카카오 로그인은 준비 중이에요', '지금은 이메일로 시작해 주세요.')}
        />
        <Button
          variant="outline"
          label="이메일로 시작하기"
          icon={<Image source={require('@/assets/images/auth/icon-mail.svg')} style={styles.mailIcon} />}
          onPress={() => router.push('/terms')}
        />
        <Text style={styles.notice}>
          시작하면 <Text style={styles.noticeLink}>이용약관</Text>과{' '}
          <Text style={styles.noticeLink}>개인정보 처리방침</Text>에 동의하게 돼요.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bgCanvas },
  content: {
    flex: 1,
    gap: spacing.xxl,
    paddingHorizontal: spacing.xxl,
    paddingTop: spacing.xxl,
    paddingBottom: spacing.xxxl,
  },
  heading: { gap: 6 },
  illustration: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  sheet: { gap: 10, paddingHorizontal: spacing.xxl, paddingTop: spacing.sm },
  kakaoIcon: { width: 18, height: 18 },
  mailIcon: { width: 16, height: 16 },
  notice: {
    ...typography.micro,
    color: colors.inkTertiary,
    textAlign: 'center',
  },
  noticeLink: { color: colors.inkSecondary, textDecorationLine: 'underline' },
});
