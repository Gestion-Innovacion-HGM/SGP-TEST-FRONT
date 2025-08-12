import { maxLength, minLength, nonEmpty, object, pipe, string } from 'valibot';

export const CreateGroupSchema = object({
  name: pipe(
    string(),
    nonEmpty('Please enter the name of the group.'),
    minLength(10, 'The name of the group must have 10 characters or more.'),
    maxLength(80, 'The name of the group must have 80 characters or less.')
  ),
});
