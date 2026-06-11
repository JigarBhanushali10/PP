import { createSlice } from '@reduxjs/toolkit';
import { postsApi, type Post } from '../api/postsApi';

/** Client-side state for the home screen. */
export interface HomeState {
  pressCount: number;
  lastPosts: Post[];
  nextPage: number;
}

const initialState: HomeState = {
  pressCount: 0,
  lastPosts: [],
  nextPage: 1,
};

/** Redux slice for counter, cached posts, and pagination. */
const homeSlice = createSlice({
  name: 'home',
  initialState,
  reducers: {
    incrementPressCount: (state) => {
      state.pressCount += 1;
    },
    clearAllData: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addMatcher(postsApi.endpoints.getPosts.matchFulfilled, (state, { payload }) => {
      const existingIds = new Set(state.lastPosts.map((post) => post.id));
      const newPosts = payload.filter((post) => !existingIds.has(post.id));
      state.lastPosts.push(...newPosts);
      state.nextPage += 1;
    });
  },
});

export const { incrementPressCount, clearAllData } = homeSlice.actions;
export default homeSlice.reducer;
