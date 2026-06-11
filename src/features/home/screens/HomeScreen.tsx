import { useCallback } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppDispatch, useAppSelector } from '../../../app/store';
import { useLazyGetPostsQuery } from '../api/postsApi';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { ItemList } from '../components/ItemList';
import { clearAllData, incrementPressCount } from '../slice/homeSlice';

const PAGE_SIZE = 10;

/** Main screen for the DeeJungle Assignment app. */
export function HomeScreen() {
  const dispatch = useAppDispatch();
  const pressCount = useAppSelector((state) => state.home.pressCount);
  const lastPosts = useAppSelector((state) => state.home.lastPosts);
  const nextPage = useAppSelector((state) => state.home.nextPage);
  const [triggerGetPosts, { isLoading, isError, error }] = useLazyGetPostsQuery();

  const hasData = pressCount > 0 || lastPosts.length > 0;

  const handleFetch = useCallback(() => {
    dispatch(incrementPressCount());
    triggerGetPosts({ page: nextPage, limit: PAGE_SIZE });
  }, [dispatch, nextPage, triggerGetPosts]);

  const handleClear = useCallback(() => {
    dispatch(clearAllData());
  }, [dispatch]);

  const errorMessage =
    isError && error
      ? 'status' in error
        ? `Failed to fetch data (${error.status})`
        : 'Failed to fetch data'
      : null;

  const itemCountLabel =
    lastPosts.length > 0
      ? `${lastPosts.length} item${lastPosts.length === 1 ? '' : 's'} loaded`
      : null;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.content}>
        <Text style={styles.title}>DeeJungle Assignment</Text>
        {itemCountLabel ? <Text style={styles.subtitle}>{itemCountLabel}</Text> : null}

        <AnimatedCounter count={pressCount} />

        {isLoading ? <ActivityIndicator style={styles.spinner} color="#3B82F6" /> : null}

        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.pressed, isLoading && styles.disabled]}
          onPress={handleFetch}
          disabled={isLoading}
        >
          <Text style={styles.buttonLabel}>Fetch Data</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            styles.secondaryButton,
            pressed && styles.pressed,
            (!hasData || isLoading) && styles.disabled,
          ]}
          onPress={handleClear}
          disabled={!hasData || isLoading}
        >
          <Text style={styles.secondaryLabel}>Clear All Data</Text>
        </Pressable>

        {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}

        <View style={styles.listContainer}>
          <ItemList items={lastPosts} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  content: { flex: 1, alignItems: 'center', paddingHorizontal: 16, paddingTop: 8, gap: 8 },
  title: { fontSize: 22, fontWeight: '800', color: '#0F172A', textAlign: 'center' },
  subtitle: { fontSize: 13, color: '#64748B', textAlign: 'center' },
  spinner: { marginVertical: 8 },
  button: {
    backgroundColor: '#1E293B',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignSelf: 'center',
    minWidth: 180,
    alignItems: 'center',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
  },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.5 },
  buttonLabel: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  secondaryLabel: { color: '#475569', fontSize: 16, fontWeight: '700' },
  error: { fontSize: 14, color: '#DC2626', textAlign: 'center' },
  listContainer: { flex: 1, width: '100%', marginTop: 8 },
});
