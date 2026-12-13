import { useRouter } from 'expo-router';

import { PlaceholderScreen } from '@/core/placeholder-screen';
import { Button } from '@/core/theme';

export default function ChatHomeScreen() {
  const router = useRouter();
  return (
    <PlaceholderScreen title="3-1 채팅 홈">
      <Button label="온보딩" variant="secondary" expand={false} onPress={() => router.push('/onboarding')} />
      <Button label="오늘" variant="secondary" expand={false} onPress={() => router.push('/today')} />
      <Button label="설정" variant="secondary" expand={false} onPress={() => router.push('/settings')} />
    </PlaceholderScreen>
  );
}
