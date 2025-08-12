import { email, minLength, object, pipe, string } from 'valibot';

export const LoginSchema = object({
  email: pipe(
    string(),
    minLength(1, 'Please enter your email.'),
    email('The email address is badly formatted.')
  ),
  password: pipe(string(), minLength(1, 'Please enter your password.')),
});
