import { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { fetchCoins } from '../api/coingecko';
import CoinRow from '../components/CoinRow';
import { Coin, RootStackParamList } from '../types';

export default function ListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  async function loadCoins() {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCoins();
      setCoins(data);
    } catch {
      setError('Veriler alınamadı. Bağlantınızı kontrol edip tekrar deneyin.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCoins();
  }, []);

  if (loading && coins.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#F7931A" />
        <Text style={styles.info}>Yükleniyor...</Text>
      </View>
    );
  }

  if (error && coins.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Pressable style={styles.button} onPress={loadCoins}>
          <Text style={styles.buttonText}>Tekrar dene</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={coins}
      keyExtractor={(coin) => coin.id}
      renderItem={({ item }) => (
        <CoinRow coin={item} onPress={() => navigation.navigate('Detail', { coin: item })} />
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  info: {
    marginTop: 12,
    fontSize: 15,
    color: '#555',
  },
  error: {
    fontSize: 15,
    color: '#c0392b',
    textAlign: 'center',
    marginBottom: 16,
  },
  button: {
    backgroundColor: '#F7931A',
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#ddd',
    marginLeft: 16,
  },
});
