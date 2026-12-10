import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

import InfoRow from '../components/InfoRow';
import PriceChange from '../components/PriceChange';
import { Coin, RootStackParamList } from '../types';
import { formatCompact, formatDate, formatPercent, formatPrice } from '../utils/format';

type Props = NativeStackScreenProps<RootStackParamList, 'Detail'>;

function buildSummary(coin: Coin): string {
  const symbol = coin.symbol.toUpperCase();
  return (
    `${coin.name} (${symbol}), piyasa değerine göre ${coin.market_cap_rank}. sıradaki kripto paradır. ` +
    `Güncel fiyatı ${formatPrice(coin.current_price)}, son 24 saatteki değişimi ${formatPercent(coin.price_change_percentage_24h)}. ` +
    `Gün içinde fiyat ${formatPrice(coin.low_24h)} ile ${formatPrice(coin.high_24h)} arasında hareket etti. ` +
    `Piyasa değeri ${formatCompact(coin.market_cap, '₺')}, 24 saatlik işlem hacmi ${formatCompact(coin.total_volume, '₺')}. ` +
    `Tüm zamanların en yüksek fiyatı ${formatPrice(coin.ath)} ile ${formatDate(coin.ath_date)} tarihinde görüldü; ` +
    `güncel fiyatın bu zirveye göre farkı ${formatPercent(coin.ath_change_percentage)}. ` +
    `Dolaşımda ${formatCompact(coin.circulating_supply)} ${symbol} bulunuyor.`
  );
}

export default function DetailScreen({ route }: Props) {
  const { coin } = route.params;
  const symbol = coin.symbol.toUpperCase();
  const [expanded, setExpanded] = useState(false);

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

      <Text style={styles.sectionTitle}>Özet</Text>
      <Text style={styles.summary} numberOfLines={expanded ? undefined : 3}>
        {buildSummary(coin)}
      </Text>
      <Pressable onPress={() => setExpanded((value) => !value)} hitSlop={8}>
        <Text style={styles.toggle}>{expanded ? 'Gizle' : 'Devamını göster'}</Text>
      </Pressable>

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
  summary: {
    fontSize: 15,
    lineHeight: 22,
    color: '#333',
  },
  toggle: {
    marginTop: 6,
    fontSize: 14,
    fontWeight: '600',
    color: '#F7931A',
  },
});
