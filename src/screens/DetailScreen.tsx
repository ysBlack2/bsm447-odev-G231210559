import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import InfoRow from '../components/InfoRow';
import PriceChange from '../components/PriceChange';
import { RootStackParamList } from '../types';
import { formatCompact, formatDate, formatPrice } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

export default function DetailScreen({ route }: Props) {
  const { coin } = route.params;
  const symbol = coin.symbol.toUpperCase();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image source={{ uri: coin.image }} style={styles.image} />
        <View>
          <Text style={styles.name}>{coin.name}</Text>
          <Text style={styles.symbol}>
            {symbol} · Sıra #{coin.market_cap_rank}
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

      <Text style={styles.sectionTitle}>Piyasa verileri</Text>
      <InfoRow label="24s en yüksek" value={formatPrice(coin.high_24h)} />
      <InfoRow label="24s en düşük" value={formatPrice(coin.low_24h)} />
      <InfoRow label="Piyasa değeri" value={formatCompact(coin.market_cap, '₺')} />
      <InfoRow label="24s işlem hacmi" value={formatCompact(coin.total_volume, '₺')} />
      <InfoRow
        label="Dolaşımdaki arz"
        value={`${formatCompact(coin.circulating_supply)} ${symbol}`}
      />
      <InfoRow
        label="Maksimum arz"
        value={coin.max_supply === null ? '—' : `${formatCompact(coin.max_supply)} ${symbol}`}
      />
      <InfoRow label="Tüm zamanların zirvesi" value={formatPrice(coin.ath)} />
      <InfoRow label="Zirve tarihi" value={formatDate(coin.ath_date)} />
      <InfoRow label="Son güncelleme" value={formatDate(coin.last_updated)} />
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
  sectionTitle: {
    marginTop: 28,
    marginBottom: 4,
    fontSize: 17,
    fontWeight: 'bold',
  },
});
