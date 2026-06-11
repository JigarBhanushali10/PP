import type { ReactNode } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from './store';

/** Props for {@link AppProvider}. */
export interface AppProviderProps {
  children: ReactNode;
}

/** Root Redux provider with redux-persist rehydration gate. */
export function AppProvider({ children }: AppProviderProps) {
  return (
    <Provider store={store}>
      <PersistGate loading={<ActivityIndicator style={styles.loading} />} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({
  loading: { flex: 1 },
});
