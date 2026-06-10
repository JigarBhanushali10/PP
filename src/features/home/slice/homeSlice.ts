import { createSlice } from '@reduxjs/toolkit';
import { postsApi } from '../api/postsApi';
import type { Post } from '../types/post';

/** Client-side state for the home screen. */
export interface HomeState {
  pressCount: number;
  lastPosts: Post[];
}

const initialState: HomeState = {
  pressCount: 0,
  lastPosts: [],
};

/**
 * Redux slice for home screen client state.
 * Server fetch state is owned by RTK Query; successful responses sync here for persistence.
 */
const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    /** Increments the fetch button press counter on every tap. */
    incrementPressCount: (state) => {
      state.pressCount += 1;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      postsApi.endpoints.getPosts.matchFulfilled,
      (state, { payload }) => {
        state.lastPosts = payload;
      },
    );
  },
});

export const { incrementPressCount } = homeSlice.actions;
export default homeSlice.reducer;
