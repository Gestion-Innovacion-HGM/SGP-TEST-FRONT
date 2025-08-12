import NextAuth, { User } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { parse } from 'valibot';

import { LoginSchema } from './schemas/login-schema';
import { axiosClient } from './services/axios-client';

interface AccessTokenUser extends User {
  accessToken: string;
}

// this function is used to authorize users to access the application based on their credentials and access token
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsedCredentials = parse(LoginSchema, credentials);

        try {
          const res = await axiosClient.post(
            '/v1/auth/login',
            parsedCredentials
          );

          if (res && res.status === 200) {
            const user: AccessTokenUser = {
              accessToken: res.data.access_token,
            };

            return user;
          }
        } catch (error: any) {
          return Promise.reject(
            new Error(error.response.data?.message || 'Authentication failed')
          );
        }

        return null;
      },
    }),
  ],
  jwt: {
    //12 horas de expiración
    maxAge: 60 * 60 * 12,
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user?.accessToken;
      }
      return token;
    },
    async session(params) {
      const { session, token } = params;
      session.user.accessToken = token.accessToken as string;
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
});
