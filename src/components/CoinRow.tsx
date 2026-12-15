import { Image, Pressable, StyleSheet, Text } from 'react-native';

import { Coin } from '../types';
import { colors } from '../theme';
import { formatPrice } from '../utils/format';

type Props = {
  coin: Coin;
  onPress?: () => void;
};

export default function CoinRow({ coin, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={styles.rank}>{coin.market_cap_rank}</Text>
      <Image source={{ uri: coin.image }} style={styles.image} />
      <Text style={styles.name}>{coin.name}</Text>
      <Text style={styles.price}>{formatPrice(coin.current_price)}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.background,
  },
  pressed: {
    backgroundColor: colors.card,
  },
  rank: {
    width: 28,
    fontSize: 13,
    color: colors.muted,
  },
  image: {
    width: 32,
    height: 32,
    marginRight: 12,
  },
  name: {
    flex: 1,
    marginRight: 8,
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  price: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.text,
  },
});
