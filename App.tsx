import { StatusBar } from 'expo-status-bar';
import { StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppProvider } from '@/app/provider';
import { HomeScreen } from '@/features/home/screens/HomeScreen';

/**
 * Root application component.
 * Wraps the app with gesture handling, safe areas, Redux, and persistence.
 */
export default function App() {
  return (
    <GestureHandlerRootView style={styles.root}>
      <SafeAreaProvider>
        <AppProvider>
          <HomeScreen />
          <StatusBar style="auto" />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

/** Root layout styles. */
const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
