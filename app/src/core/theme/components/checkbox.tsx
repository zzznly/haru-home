import { StyleSheet, Text, View } from 'react-native';

import { colors } from '../colors';
import { typography } from '../typography';

type CheckboxProps = {
  checked: boolean;
};

/**
 * 둥근 체크 표시 (22pt). 누르는 영역은 이 표시를 감싼 줄이 맡으므로
 * 여기서는 그리기만 한다.
 */
export function Checkbox({ checked }: CheckboxProps) {
  return (
    <View style={[styles.circle, checked ? styles.checked : styles.unchecked]}>
      {checked ? <Text style={styles.mark}>✓</Text> : null}
    </View>
  );
}

const SIZE = 22;

const styles = StyleSheet.create({
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checked: { backgroundColor: colors.brandPrimary },
  unchecked: { borderWidth: 1.6, borderColor: colors.inkTertiary },
  mark: { ...typography.caption, fontWeight: '700', color: colors.inkInverse },
});
