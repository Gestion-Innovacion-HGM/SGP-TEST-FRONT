import {
  boolean,
  maxLength,
  minLength,
  nonEmpty,
  number,
  object,
  optional,
  pipe,
  string,
} from 'valibot';

export const CreateRequisiteSchema = object({
  name: pipe(
    string(),
    nonEmpty('Please enter the name of the requisite.'),
    minLength(4, 'The name of the requisite must have 4 characters or more.'),
    maxLength(80, 'The name of the requisite must have 80 characters or less.')
  ),
  description: optional(string()),
  format: optional(string()),
  isValidityRequired: optional(boolean()),
  validityValue: optional(number()),
  validityUnit: optional(string()),
});
