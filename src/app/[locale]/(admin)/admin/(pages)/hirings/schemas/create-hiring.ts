import {
  maxLength,
  minLength,
  nonEmpty,
  object,
  pipe,
  string,
  transform,
} from 'valibot';

export const CreateHiringSchema = object({
  type: pipe(
    string(),
    nonEmpty('Please enter the type of the hiring.'),
    minLength(3, 'The type of the hiring must have 3 characters or more.'),
    maxLength(40, 'The type of the hiring must have 40 characters or less.')
  ),
  requisitesNames: pipe(
    string(),
    transform((input) => input.split(','))
  ),
});
