import { BASE_URL } from './config';
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const sellerApi = createApi({
  reducerPath: "newsCategoryApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
  }),
  endpoints: (builder) => ({
    getSellers: builder.query({
      query: () => "/bestseller",
    }),
  }),
});

export const { useGetSellersQuery } = sellerApi;
