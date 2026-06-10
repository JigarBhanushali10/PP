import { FlatList, StyleSheet, Text, View } from 'react-native';
import type { Post } from '../types/post';

export interface ItemListProps {
  /** Posts to display in the list. */
  items: Post[];
}

/**
 * Renders fetched posts in a scrollable list.
 */
export function ItemList({ items }: ItemListProps) {
  return (
    <FlatList
      data={items}
      keyExtractor={(item) => String(item.id)}
      renderItem={({ item }) => <PostRow item={item} />}
      contentContainerStyle={styles.list}
      ListEmptyComponent={<Text style={styles.empty}>No data yet. Tap Fetch Data.</Text>}
    />
  );
}

function PostRow({ item }: { item: Post }) {
  return (
    <View style={styles.row}>
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.body} numberOfLines={2}>
        {item.body}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    flexGrow: 1,
  },
  row: {
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  body: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 18,
  },
  empty: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 32,
    fontSize: 15,
  },
});
