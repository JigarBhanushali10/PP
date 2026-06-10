import { useCallback } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { useLazyGetPostsQuery } from '../api/postsApi';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { FetchButton } from '../components/FetchButton';
import { ItemList } from '../components/ItemList';
import { incrementPressCount } from '../slice/homeSlice';

/**
 * Main screen: animated counter, fetch action, and post list.
 */
export function HomeScreen() {
  const dispatch = useAppDispatch();
  const pressCount = useAppSelector((state) => state.home.pressCount);
  const lastPosts = useAppSelector((state) => state.home.lastPosts);
  const [triggerGetPosts, { isLoading, isError, error }] = useLazyGetPostsQuery();

  const handleFetch = useCallback(() => {
    dispatch(incrementPressCount());
    triggerGetPosts();
  }, [dispatch, triggerGetPosts]);

  const errorMessage =
    isError && error
      ? 'status' in error
        ? `Failed to fetch data (${error.status})`
        : 'Failed to fetch data'
      : null;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>DeeJungle Assignment</Text>
      </View>
      <AnimatedCounter count={pressCount} />
      <FetchButton onPress={handleFetch} isLoading={isLoading} />
      {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}
      <View style={styles.listContainer}>
        <ItemList items={lastPosts} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    paddingTop: 8,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#0F172A',
  },
  error: {
    color: '#DC2626',
    textAlign: 'center',
    marginTop: 12,
    paddingHorizontal: 16,
    fontSize: 14,
  },
  listContainer: {
    flex: 1,
    marginTop: 16,
  },
});
