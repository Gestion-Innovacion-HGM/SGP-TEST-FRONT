import {
  array,
  length,
  maxLength,
  minLength,
  nonEmpty,
  object,
  optional,
  pipe,
  string,
  transform,
} from 'valibot';

export enum Category {
  SERVICES = 'SERVICES',
  PRODUCTS = 'PRODUCTS',
}

export const CreateServiceSchema = object({
  category: pipe(string(), nonEmpty('Debe seleccionar una categoría')),
  name: pipe(
    string(),
    nonEmpty('El nombre es obligatorio'),
    minLength(3, 'El nombre debe tener al menos 3 caracteres'),
    maxLength(80, 'El nombre debe tener menos de 80 caracteres')
  ),
  code: optional(
    pipe(
      string(),
      transform((input) => Number(input))
    )
  ),
  costCenter: pipe(
    string(),
    nonEmpty('El centro de costos es obligatorio'),
    length(4, 'El centro de costos debe tener 4 caracteres')
  ),
  qualificationDistinctiveNumber: pipe(
    string(),
    nonEmpty('El número distintivo de calificación es obligatorio'),
    length(11, 'El número distintivo de calificación debe tener 11 caracteres')
  ),
  groupName: pipe(string(), nonEmpty('Debe seleccionar un grupo')),
  profilesNames: pipe(
    string(),
    nonEmpty('Debe seleccionar al menos un perfil'),
    transform((input) => input.split(','))
  ),
  locations: pipe(
    array(
      object({
        tower: string(),
        floor: string(),
      })
    ),
    nonEmpty('Debe seleccionar al menos una ubicación')
  ),
  requisitesNames: pipe(
    string(),
    nonEmpty('Debe seleccionar al menos un requisito'),
    transform((input) => input.split(','))
  ),
});
