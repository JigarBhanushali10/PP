import AsyncStorage from '@react-native-async-storage/async-storage';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { useDispatch, useSelector, type TypedUseSelectorHook } from 'react-redux';
import {
  FLUSH,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  REHYDRATE,
  persistReducer,
  persistStore,
} from 'redux-persist';
import { postsApi } from '../features/home/api/postsApi';
import homeReducer from '../features/home/slice/homeSlice';

/** redux-persist configuration — only `home` slice is persisted. */
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['home'],
};

const rootReducer = combineReducers({
  home: homeReducer,
  [postsApi.reducerPath]: postsApi.reducer,
});

const persistedReducer = persistReducer(persistConfig, rootReducer);

/** Configured Redux store with persistence and RTK Query middleware. */
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(postsApi.middleware),
});

setupListeners(store.dispatch);

/** Persistor instance used by {@link AppProvider} PersistGate. */
export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

/** Typed dispatch hook bound to {@link AppDispatch}. */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/** Typed selector hook bound to {@link RootState}. */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
