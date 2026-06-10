import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

export interface FetchButtonProps {
  /** Called when the user taps the fetch button. */
  onPress: () => void;
  /** Whether a fetch request is in progress. */
  isLoading: boolean;
}

/**
 * Primary action button that triggers a data fetch.
 */
export function FetchButton({ onPress, isLoading }: FetchButtonProps) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        pressed && styles.pressed,
        isLoading && styles.disabled,
      ]}
      onPress={onPress}
      disabled={isLoading}
      accessibilityRole="button"
      accessibilityLabel="Fetch Data"
    >
      {isLoading ? (
        <ActivityIndicator color="#FFFFFF" />
      ) : (
        <Text style={styles.label}>Fetch Data</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#1E293B',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
    alignSelf: 'center',
    minWidth: 160,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.85,
  },
  disabled: {
    opacity: 0.7,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
