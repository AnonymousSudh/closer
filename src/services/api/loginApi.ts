// src/api/loginApi.ts

import { baseApi } from './baseApi';

export const loginApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    sendVerificationCode: builder.mutation<
      { success: boolean; message?: string },
      { phone: string }
    >({
      query: ({ phone }) => ({
        url: '/auth/send-code',
        method: 'POST',
        body: { phone },
      }),
      invalidatesTags: ['User'],
    }),

    // New endpoint for OTP verification
    verifyCode: builder.mutation<
      { success: boolean; message?: string; token?: string },
      { phone: string; code: string }
    >({
      query: ({ phone, code }) => ({
        url: '/auth/verify-code',
        method: 'POST',
        body: { phone, code },
      }),
      invalidatesTags: ['User'],
    }),

    // New endpoint for resending code
    resendCode: builder.mutation<
      { success: boolean; message?: string },
      { phone: string }
    >({
      query: ({ phone }) => ({
        url: '/auth/send-code',
        method: 'POST',
        body: { phone },
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useSendVerificationCodeMutation,
  useVerifyCodeMutation,
  useResendCodeMutation,
} = loginApi;
