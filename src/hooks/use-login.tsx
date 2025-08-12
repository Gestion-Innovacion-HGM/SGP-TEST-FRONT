import { FormEvent, useState } from 'react';

import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { ValiError, parse } from 'valibot';

import { LoginSchema } from '@/schemas/login-schema';

/**
 * This hook provides a function to handle the login form submission.
 *
 * When the form is submitted, it calls the `signIn` function from `next-auth` with the
 * `credentials` provider and the `username` and `password` from the form data.
 *
 * If the authentication is successful, it redirects the user to the root path.
 *
 * If the authentication fails, it shows an error message to the user.
 *
 * @returns {Object} An object with the `onSubmit` function and the `isLoading` state.
 */
export default function useLogin() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Handles the login form submission.
   *
   * @param {FormEvent<HTMLFormElement>} event The form event.
   */
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    let toastLoading: string | undefined;

    const formData = new FormData(event.currentTarget);
    const rawFormData = Object.fromEntries(formData.entries());

    try {
      /* Parse the form data using the LoginSchema */
      const { email, password } = parse(LoginSchema, rawFormData);
      toastLoading = toast.loading('Cargando...');
      setIsLoading(true);

      /* Call the signIn function from next-auth */
      signIn('credentials', {
        username: email,
        password: password,
        redirect: false,
      })
        .then((result) => {
          if (!result) return;

          if (!result.ok) {
            /* If the authentication fails, show an error message */
            toast.dismiss(toastLoading);
            setIsLoading(false);
            return toast.error(result.error as string);
          } else {
            /* If the authentication is successful, redirect the user */
            toast.dismiss(toastLoading);
            setIsLoading(false);
            toast.success('¡Bienvenido!');
            return router.push('/');
          }
        })
        .catch((error: any) => {
          /* If the request fails, show an error message */
          toast.dismiss(toastLoading);
          setIsLoading(false);

          toast.error(error);
        });
    } catch (error: any) {
      /* If the form data is invalid, show an error message */
      toast.dismiss(toastLoading);
      setIsLoading(false);

      if (error instanceof ValiError) {
        return error.issues.forEach((issue) => {
          return toast.error(issue.message);
        });
      }
    }
  }

  return { onSubmit, isLoading };
}
