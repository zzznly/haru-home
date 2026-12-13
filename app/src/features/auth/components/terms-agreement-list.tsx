import { Fragment } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Checkbox, colors, spacing, typography } from '@/core/theme';

import { TERMS_AGREEMENT_ITEMS, type TermsAgreementKey, type TermsAgreementState } from '../hooks/use-terms-agreements';

type TermsAgreementListProps = {
  checked: TermsAgreementState;
  allChecked: boolean;
  onToggle: (key: TermsAgreementKey) => void;
  onToggleAll: () => void;
};

/** 전체 동의 줄 + 항목별 동의 줄을 담은 카드 (L-1). 줄 전체가 체크 영역이다. */
export function TermsAgreementList({ checked, allChecked, onToggle, onToggleAll }: TermsAgreementListProps) {
  return (
    <Card style={styles.card}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel="전체 동의"
        accessibilityState={{ checked: allChecked }}
        onPress={onToggleAll}
        style={[styles.row, styles.allRow]}>
        <View style={styles.texts}>
          <Text style={typography.rowStrong}>전체 동의</Text>
          <Text style={styles.hint}>선택 항목을 포함해 모두 동의해요</Text>
        </View>
        <Checkbox checked={allChecked} />
      </Pressable>

      {TERMS_AGREEMENT_ITEMS.map((item) => {
        const label = `[${item.required ? '필수' : '선택'}] ${item.label}`;
        return (
          <Fragment key={item.key}>
            <View style={styles.divider} />
            <Pressable
              accessibilityRole="checkbox"
              accessibilityLabel={label}
              accessibilityState={{ checked: checked[item.key] }}
              onPress={() => onToggle(item.key)}
              style={styles.row}>
              <Checkbox checked={checked[item.key]} />
              <View style={styles.texts}>
                <Text style={typography.row}>{label}</Text>
                {'description' in item ? <Text style={styles.hint}>{item.description}</Text> : null}
              </View>
              {item.hasDetail ? <Text style={styles.chevron}>›</Text> : null}
            </Pressable>
          </Fragment>
        );
      })}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { paddingHorizontal: 0, paddingVertical: 0 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: 13,
  },
  allRow: { backgroundColor: colors.brandSoft },
  texts: { flex: 1, gap: 1 },
  hint: { ...typography.caption, color: colors.inkTertiary },
  chevron: { ...typography.description, color: colors.inkTertiary },
  divider: { height: 1, backgroundColor: colors.borderDefault },
});
