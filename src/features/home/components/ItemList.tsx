import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { Post } from '../api/postsApi';

/** Props for {@link ItemList}. */
export interface ItemListProps {
  items: Post[];
}

/** Scrollable list of fetched posts. */
export function ItemList({ items }: ItemListProps) {
  if (items.length === 0) {
    return (
      <View style={styles.emptyHost}>
        <Text style={styles.empty}>No data yet. Tap Fetch Data.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(item) => String(item.id)}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.body} numberOfLines={2}>
            {item.body}
          </Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { paddingHorizontal: 16, paddingBottom: 24 },
  row: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  title: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 6 },
  body: { fontSize: 13, color: '#475569', lineHeight: 18 },
  emptyHost: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 32 },
  empty: { color: '#94A3B8', fontSize: 15 },
});
