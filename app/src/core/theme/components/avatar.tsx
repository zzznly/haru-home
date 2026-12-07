import { StyleSheet, Text, View } from 'react-native';

import { colors, memberTones, type MemberTone } from '../colors';
import { typography } from '../typography';

type AvatarProps = {
  name: string;
  tone: MemberTone;
  /** 시안에서 쓰는 크기: 24 · 28 · 32. */
  size?: number;
  /** 겹쳐 놓을 때 쓰는 바탕색 테두리. */
  outlined?: boolean;
};

/** Figma `Avatar`. 멤버 이름의 첫 글자를 멤버 색 원 안에 그린다. */
export function Avatar({ name, tone, size = 28, outlined = false }: AvatarProps) {
  const palette = memberTones[tone];
  const fontSize = Math.round(size * 0.42);
  return (
    <View
      style={[
        styles.circle,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: palette.soft },
        outlined && styles.outlined,
      ]}>
      <Text
        style={[
          typography.labelStrong,
          { color: palette.color, fontSize, lineHeight: Math.round(fontSize * 1.4) },
        ]}>
        {Array.from(name)[0] ?? ''}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: { alignItems: 'center', justifyContent: 'center' },
  outlined: { borderWidth: 2, borderColor: colors.bgCanvas },
});
