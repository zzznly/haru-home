import { StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing, typography } from '@/core/theme';

const TAGS = [
  { emoji: '🧹', label: '집안일' },
  { emoji: '🐶', label: '반려동물' },
  { emoji: '🧾', label: '행정' },
  { emoji: '👶', label: '육아' },
] as const;

/** 온보딩 그림 아래의 카테고리 예시 줄. */
export function CategoryTags() {
  return (
    <View style={styles.row}>
      {TAGS.map((tag) => (
        <View key={tag.label} style={styles.tag}>
          <Text style={styles.emoji}>{tag.emoji}</Text>
          <Text style={typography.captionStrong}>{tag.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  tag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.tag,
    backgroundColor: colors.bgSubtle,
  },
  emoji: { ...typography.label, color: colors.inkPrimary, fontWeight: '400' },
});
