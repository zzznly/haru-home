import { Nunito_800ExtraBold } from '@expo-google-fonts/nunito/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/core/theme';

/**
 * 라우터 뼈대. 탭 바가 없고 채팅(index)이 홈이다.
 * 로그인 여부에 따른 리다이렉트는 1-1 로그인에서 붙인다.
 */
export default function RootLayout() {
  // 워드마크용 폰트. 실패해도 시스템 폰트로 그리므로 화면은 막지 않는다.
  const [fontsLoaded, fontError] = useFonts({ Nunito_800ExtraBold });
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bgCanvas } }} />
    </>
  );
}
