import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

export interface AnimatedCounterProps {
  /** Current number of fetch button presses. */
  count: number;
}

const MAX_SCALE_COUNT = 10;
const BASE_FONT_SIZE = 48;
const BASE_SIZE = 120;

/**
 * Prominent animated counter that transitions color, size, and shape as the count grows.
 */
export function AnimatedCounter({ count }: AnimatedCounterProps) {
  const scale = useSharedValue(1);
  const progress = useSharedValue(count);

  useEffect(() => {
    progress.value = withTiming(Math.min(count, MAX_SCALE_COUNT), { duration: 400 });
    scale.value = withSpring(1.15, { damping: 8 }, () => {
      scale.value = withSpring(1, { damping: 10 });
    });
  }, [count, progress, scale]);

  const containerStyle = useAnimatedStyle(() => {
    const t = progress.value / MAX_SCALE_COUNT;
    const borderRadius = interpolate(progress.value, [0, MAX_SCALE_COUNT], [BASE_SIZE / 2, 16]);
    const backgroundColor = interpolateColor(
      t,
      [0, 0.33, 0.66, 1],
      ['#3B82F6', '#8B5CF6', '#F97316', '#EF4444'],
    );

    return {
      width: BASE_SIZE + t * 20,
      height: BASE_SIZE + t * 20,
      borderRadius,
      backgroundColor,
      transform: [{ scale: scale.value }],
    };
  });

  const textStyle = useAnimatedStyle(() => ({
    fontSize: interpolate(
      progress.value,
      [0, MAX_SCALE_COUNT],
      [BASE_FONT_SIZE, BASE_FONT_SIZE + 24],
    ),
  }));

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Fetches</Text>
      <Animated.View style={[styles.counter, containerStyle]}>
        <Animated.Text style={[styles.count, textStyle]}>{count}</Animated.Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginVertical: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  counter: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
});
