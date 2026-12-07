import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { fetchCoins } from '../api/coingecko';
import CoinRow from '../components/CoinRow';
import { Coin, RootStackParamList } from '../types';

const PAGE_SIZE = 10;

export default function ListScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const [coins, setCoins] = useState<Coin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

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

  const search = query.trim().toLowerCase();
  const filtered = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search) || coin.symbol.toLowerCase().includes(search),
  );
  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <View style={styles.container}>
      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color="#999" />
        <TextInput
          style={styles.searchInput}
          value={query}
          onChangeText={setQuery}
          placeholder="Coin ara (ad veya sembol)"
          placeholderTextColor="#999"
          autoCorrect={false}
          autoCapitalize="none"
        />
        {query.length > 0 && (
          <Pressable onPress={() => setQuery('')} hitSlop={10}>
            <Ionicons name="close-circle" size={18} color="#999" />
          </Pressable>
        )}
      </View>
      <FlatList
        data={visible}
        keyExtractor={(coin) => coin.id}
        renderItem={({ item }) => (
          <CoinRow coin={item} onPress={() => navigation.navigate('Detail', { coin: item })} />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={
          <Text style={styles.empty}>"{query.trim()}" için sonuç bulunamadı.</Text>
        }
        ListFooterComponent={
          hasMore ? (
            <Pressable
              style={styles.moreButton}
              onPress={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              <Text style={styles.buttonText}>Daha fazla</Text>
            </Pressable>
          ) : undefined
        }
        keyboardShouldPersistTaps="handled"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 12,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: '#f2f2f2',
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: 8,
    paddingVertical: 10,
    fontSize: 15,
  },
  empty: {
    marginTop: 32,
    textAlign: 'center',
    fontSize: 15,
    color: '#888',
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
  moreButton: {
    alignItems: 'center',
    backgroundColor: '#F7931A',
    paddingVertical: 12,
    margin: 16,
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
