'use server';

import { AuthError } from 'next-auth';

import { signIn } from '@/auth';

export async function authenticate(formData: FormData): Promise<{
  type: 'error' | 'success';
  message?: string;
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    await signIn('credentials', {
      email: rawFormData.email,
      password: rawFormData.password,
      redirect: false,
    });

    return {
      type: 'success',
      message: 'Login successful',
    };
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return {
            type: 'error',
            message: 'Invalid email or password',
          };
        case 'CallbackRouteError':
          return {
            type: 'error',
            message: error.cause?.err?.message,
          };
        default:
          return {
            type: 'error',
            message: 'Something went wrong.',
          };
      }
    }
    throw error;
  }
}
