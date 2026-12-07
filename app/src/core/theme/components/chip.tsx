import { StyleSheet, Text, View } from 'react-native';

import { colors, memberTones, type MemberTone } from '../colors';
import { radius } from '../spacing';
import { typography } from '../typography';

type ChipProps = {
  label: string;
  /** 주면 멤버 색, 없으면 Neutral. */
  tone?: MemberTone;
};

/** Figma `Chip`. */
export function Chip({ label, tone }: ChipProps) {
  const palette = tone ? memberTones[tone] : undefined;
  return (
    <View style={[styles.chip, palette && { backgroundColor: palette.soft }]}>
      <Text style={[typography.captionStrong, palette && { color: palette.color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chip: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: radius.chip,
    backgroundColor: colors.bgSubtle,
  },
});
