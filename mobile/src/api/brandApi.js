import { BASE_URL } from './config';
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const brandApi = createApi({
  reducerPath: "brandProductApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
  }),
  endpoints: (builder) => ({
    getBrands: builder.query({
      query: () => "/brand",
    }),
  }),
});

export const { useGetBrandsQuery } = brandApi;
