import { maxLength, minLength, nonEmpty, object, pipe, string } from 'valibot';

export const CreateTowerSchema = object({
  name: pipe(
    string(),
    nonEmpty('Please enter the name of the tower.'),
    minLength(3, 'The name of the tower must have 3 characters or more.'),
    maxLength(20, 'The name of the tower must have 20 characters or less.')
  ),
});
