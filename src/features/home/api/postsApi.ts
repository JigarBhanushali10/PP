import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/** A post resource from the JSONPlaceholder API. */
export interface Post {
  id: number;
  userId: number;
  title: string;
  body: string;
}

/** Arguments for a paginated posts request. */
export interface GetPostsArgs {
  page: number;
  limit?: number;
}

/**
 * RTK Query API for JSONPlaceholder posts.
 * Successful responses are appended into `home.lastPosts` via homeSlice.
 */
export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  endpoints: (builder) => ({
    getPosts: builder.query<Post[], GetPostsArgs>({
      query: ({ page, limit = 10 }) => `/posts?_page=${page}&_limit=${limit}`,
    }),
  }),
});

export const { useLazyGetPostsQuery } = postsApi;
