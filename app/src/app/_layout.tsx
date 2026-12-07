import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { colors } from '@/core/theme';

/**
 * 라우터 뼈대. 탭 바가 없고 채팅(index)이 홈이다.
 * 로그인 여부에 따른 리다이렉트는 1-1 로그인에서 붙인다.
 */
export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bgCanvas } }} />
    </>
  );
}
