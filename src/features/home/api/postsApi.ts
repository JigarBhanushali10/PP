import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type { Post } from '../types/post';

/**
 * RTK Query API for JSONPlaceholder posts.
 */
export const postsApi = createApi({
  reducerPath: 'postsApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://jsonplaceholder.typicode.com',
  }),
  tagTypes: ['Post'],
  endpoints: (builder) => ({
    /**
     * Fetches a limited list of posts for the home screen.
     */
    getPosts: builder.query<Post[], void>({
      query: () => '/posts?_limit=10',
      providesTags: ['Post'],
    }),
  }),
});

export const { useGetPostsQuery, useLazyGetPostsQuery } = postsApi;
