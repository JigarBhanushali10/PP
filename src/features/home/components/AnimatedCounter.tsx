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

/** Props for {@link AnimatedCounter}. */
export interface AnimatedCounterProps {
  /** Current number of fetch button presses. Drives color, size, and shape animations. */
  count: number;
}

/** Visual cap used for interpolation — growth slows but counter still shows true count. */
const VISUAL_CAP = 15;
const BASE_FONT_SIZE = 44;
const BASE_SIZE = 110;

/**
 * Prominent animated counter that transitions color, font size, border radius, and scale
 * as the fetch count increases.
 */
export function AnimatedCounter({ count }: AnimatedCounterProps) {
  const popScale = useSharedValue(1);
  const progress = useSharedValue(count);

  useEffect(() => {
    progress.value = withTiming(count, { duration: 500 });
    popScale.value = withSpring(1.2, { damping: 6, stiffness: 200 }, () => {
      popScale.value = withSpring(1, { damping: 8, stiffness: 180 });
    });
  }, [count, progress, popScale]);

  const containerStyle = useAnimatedStyle(() => {
    const visual = Math.min(progress.value, VISUAL_CAP);
    const t = visual / VISUAL_CAP;

    const size = interpolate(visual, [0, VISUAL_CAP], [BASE_SIZE, BASE_SIZE + 36]);
    const borderRadius = interpolate(visual, [0, VISUAL_CAP], [size / 2, 14]);
    const backgroundColor = interpolateColor(
      t,
      [0, 0.25, 0.5, 0.75, 1],
      ['#2563EB', '#7C3AED', '#DB2777', '#EA580C', '#DC2626'],
    );
    const borderWidth = interpolate(visual, [0, VISUAL_CAP], [0, 4]);

    return {
      width: size,
      height: size,
      borderRadius,
      backgroundColor,
      borderWidth,
      borderColor: '#FFFFFF',
      transform: [{ scale: popScale.value }],
    };
  });

  const textStyle = useAnimatedStyle(() => {
    const visual = Math.min(progress.value, VISUAL_CAP);
    const t = visual / VISUAL_CAP;

    return {
      fontSize: interpolate(visual, [0, VISUAL_CAP], [BASE_FONT_SIZE, BASE_FONT_SIZE + 28]),
      color: interpolateColor(t, [0, 0.5, 1], ['#FFFFFF', '#FEF3C7', '#FFFFFF']),
    };
  });

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Fetches</Text>
      <Animated.View style={[styles.counter, containerStyle]}>
        <Animated.Text style={[styles.count, textStyle]}>{count}</Animated.Text>
      </Animated.View>
    </View>
  );
}

/** Local styles for the animated counter layout. */
const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    marginVertical: 20,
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
    fontWeight: '800',
  },
});
