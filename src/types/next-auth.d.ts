import NextAuth, { DefaultSession, User as DefaultUser } from 'next-auth';

declare module 'next-auth' {
  interface User extends DefaultUser {
    accessToken: string;
  }
  interface Session {
    user: {
      accessToken: string;
    } & DefaultSession['user'];
  }
}
