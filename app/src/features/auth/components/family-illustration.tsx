import { Image } from 'expo-image';
import { StyleSheet } from 'react-native';

/** 온보딩 · 로그인 화면 가운데의 둥근 가족 그림 (240pt, 화면이 낮으면 줄어든다). */
export function FamilyIllustration() {
  return (
    <Image
      source={require('@/assets/images/auth/family-illustration.jpg')}
      contentFit="cover"
      accessibilityLabel="강아지를 안고 웃는 가족"
      style={styles.image}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    maxWidth: 240,
    maxHeight: 240,
    aspectRatio: 1,
    flexShrink: 1,
    borderRadius: 120,
  },
});
