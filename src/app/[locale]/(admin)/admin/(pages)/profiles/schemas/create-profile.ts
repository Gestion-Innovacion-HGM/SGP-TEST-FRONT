import {
  maxLength,
  minLength,
  nonEmpty,
  object,
  pipe,
  string,
  transform,
} from 'valibot';

export const CreateProfileSchema = object({
  name: pipe(
    string(),
    nonEmpty('Please enter the name of the profile.'),
    minLength(3, 'The name of the profile must have 3 characters or more.'),
    maxLength(80, 'The name of the profile must have 80 characters or less.')
  ),
  requisitesNames: pipe(
    string(),
    transform((input) => input.split(','))
  ),
});
