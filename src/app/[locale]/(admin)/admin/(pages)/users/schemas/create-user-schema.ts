import {
  email,
  length,
  literal,
  maxLength,
  minLength,
  nonEmpty,
  object,
  optional,
  pipe,
  string,
  transform,
  union,
} from 'valibot';

export const CreateUserSchema = object({
  firstName: pipe(
    string(),
    nonEmpty('The first name of the user cannot be empty.'),
    minLength(2, 'The first name of the user must have 2 characters or more.'),
    maxLength(16, 'The first name of the user must have 16 characters or less.')
  ),
  secondName: union([
    pipe(
      string(),
      minLength(
        2,
        'The second name of the user must have 2 characters or more.'
      ),
      maxLength(
        16,
        'The second name of the user must have 16 characters or less.'
      )
    ),
    pipe(
      literal(''),
      transform((input) => (input.length > 0 ? input : undefined))
    ),
  ]),
  surname: pipe(
    string(),
    nonEmpty('The surname of the user cannot be empty.'),
    minLength(2, 'The surname of the user must have 2 characters or more.'),
    maxLength(16, 'The surname of the user must have 16 characters or less.')
  ),
  secondSurname: pipe(
    string(),
    minLength(
      2,
      'The second surname of the user must have 2 characters or more.'
    ),
    maxLength(
      16,
      'The second surname of the user must have 16 characters or less.'
    ),
    transform((input) => (input.length > 0 ? input : undefined))
  ),
  email: pipe(
    string(),
    nonEmpty('The email of the user cannot be empty.'),
    email('Please enter a valid email address.')
  ),
  birthdate: pipe(
    string(),
    nonEmpty('Please enter the birthdate of the user.'),
    length(10, 'Please enter a valid birthdate.')
  ),
  sex: pipe(string(), nonEmpty('Please select the sex of the user.')),
  idDocument: object({
    type: pipe(
      string(),
      nonEmpty('Please select the document type of the user.')
    ),
    number: pipe(
      string(),
      nonEmpty('Please enter the document number of the user.'),
      maxLength(16, 'Please enter a valid document number.')
    ),
  }),
  militaryCard: optional(
    object({
      class: optional(
        pipe(string(), nonEmpty('Please enter the military card class.'))
      ),
      number: optional(
        pipe(
          string(),
          nonEmpty('Please enter the military card number.'),
          length(10, 'Please enter a valid military card number.')
        )
      ),
      district: optional(
        pipe(
          string(),
          minLength(1, 'Please enter the district.'),
          maxLength(2, 'Please enter a valid district.')
        )
      ),
    })
  ),
  address: object({
    state: pipe(string(), nonEmpty('Please enter the state of the user.')),
    municipality: pipe(
      string(),
      nonEmpty('Please enter the municipality of the user.')
    ),
    neighborhood: pipe(string(), nonEmpty('Please enter the neighborhood.')),

    typeOfRoad: pipe(string(), nonEmpty('Please enter the type of road.')),
    firstAddressField: optional(string()),
    secondAddressField: optional(string()),
    thirdAddressField: optional(string()),
    propertyType: optional(string()),
    namePropertyType: optional(string()),
    blockOrInterior: optional(string()),
    blockOrInteriorName: optional(string()),
    observation: optional(string()),
  }),
  profileName: pipe(
    string(),
    nonEmpty('Please select the profile of the user.')
  ),
  hiringName: pipe(string(), nonEmpty('Please select the hiring of the user.')),
  groupName: pipe(string(), nonEmpty('Please select the group of the user.')),
  roles: pipe(
    string(),
    nonEmpty('Please select the roles of the user.'),
    transform((value) => value.toString().split(','))
  ),
  servicesNames: pipe(
    string(),
    nonEmpty('Please select the services of the user.'),
    transform((value) => value.toString().split(','))
  ),
});
