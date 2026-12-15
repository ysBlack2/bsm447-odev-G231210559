import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { colors } from '../theme';
import { formatPercent } from '../utils/format';

type Props = {
  value: number | null;
  size?: number;
};

export default function PriceChange({ value, size = 13 }: Props) {
  const color = value === null || value === 0 ? colors.muted : value > 0 ? colors.up : colors.down;
  const icon = value !== null && value > 0 ? 'caret-up' : 'caret-down';

  return (
    <View style={styles.row}>
      {value !== null && value !== 0 && <Ionicons name={icon} size={size} color={color} />}
      <Text style={[styles.text, { color, fontSize: size }]}>{formatPercent(value)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text: {
    fontWeight: '500',
  },
});
