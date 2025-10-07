import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({ baseUrl: '/api' }), // Adjust the base URL as needed
  endpoints: builder => ({
    sendOtp: builder.mutation({
      query: ({ countryCode, phone }) => ({
        url: '/send-otp',
        method: 'POST',
        body: { countryCode, phone },
      }),
    }),
  }),
});

export const { useSendOtpMutation } = apiSlice;
