import { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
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
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  async function loadCoins() {
    try {
      const data = await fetchCoins();
      setCoins(data);
    } catch {}
  }

  function changeQuery(text: string) {
    setQuery(text);
    setVisibleCount(PAGE_SIZE);
  }

  useEffect(() => {
    loadCoins();
  }, []);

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
          onChangeText={changeQuery}
          placeholder="Coin ara (ad veya sembol)"
          placeholderTextColor="#999"
          autoCorrect={false}
          autoCapitalize="none"
        />
      </View>
      <FlatList
        data={visible}
        keyExtractor={(coin) => coin.id}
        renderItem={({ item }) => (
          <CoinRow coin={item} onPress={() => navigation.navigate('Detail', { coin: item })} />
        )}
        ListFooterComponent={
          hasMore ? (
            <Pressable
              style={styles.moreButton}
              onPress={() => setVisibleCount((count) => count + PAGE_SIZE)}
            >
              <Text style={styles.moreText}>Daha fazla</Text>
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
  moreButton: {
    alignItems: 'center',
    backgroundColor: '#F7931A',
    paddingVertical: 12,
    margin: 16,
    borderRadius: 8,
  },
  moreText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
