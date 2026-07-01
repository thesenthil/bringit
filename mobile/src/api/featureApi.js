import { BASE_URL } from './config';
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const featureApi = createApi({
  reducerPath: "featureProductApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
  }),
  endpoints: (builder) => ({
    getFeatures: builder.query({
      query: () => "/features",
    }),
  }),
});

export const { useGetFeaturesQuery } = featureApi;
