import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import PriceChange from '../components/PriceChange';
import { RootStackParamList } from '../types';
import { formatPrice } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  const { coin } = route.params;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: coin.image }} style={styles.image} />
        <View>
          <Text style={styles.name}>{coin.name}</Text>
          <Text style={styles.symbol}>
            {coin.symbol.toUpperCase()} · Sıra #{coin.market_cap_rank}
          </Text>
        </View>
      </View>

      <Text style={styles.price}>{formatPrice(coin.current_price)}</Text>
      <View style={styles.changeRow}>
        <PriceChange value={coin.price_change_percentage_24h} size={16} />
        <Text style={styles.changeAmount}>
          {formatPrice(coin.price_change_24h)} (24 saat)
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  image: {
    width: 56,
    height: 56,
    marginRight: 14,
  },
  name: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  symbol: {
    fontSize: 14,
    color: '#888',
    marginTop: 2,
  },
  price: {
    fontSize: 32,
    fontWeight: 'bold',
  },
  changeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  changeAmount: {
    marginLeft: 8,
    fontSize: 14,
    color: '#888',
  },
});
