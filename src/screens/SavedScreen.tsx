import { useCallback, useState } from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import CoinRow from '../components/CoinRow';
import { loadSaved } from '../storage/savedCoins';
import { colors } from '../theme';
import { Coin } from '../types';

export default function SavedScreen() {
  const [saved, setSaved] = useState<Coin[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadSaved().then(setSaved);
    }, []),
  );

  return (
    <FlatList
      style={styles.list}
      data={saved}
      keyExtractor={(coin) => coin.id}
      renderItem={({ item }) => <CoinRow coin={item} />}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
