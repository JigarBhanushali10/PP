import { useDispatch, useSelector } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { AppDispatch, RootState } from './store';

/** Typed dispatch hook for the app store. */
export const useAppDispatch = () => useDispatch<AppDispatch>();

/** Typed selector hook for the app store. */
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
