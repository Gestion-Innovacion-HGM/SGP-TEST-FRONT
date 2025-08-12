'use server';

import { revalidatePath } from 'next/cache';
import { ValiError, parse } from 'valibot';

import { axiosClient } from '@/services/axios-client';
import { yearsOld } from '@/utils/utils';

import {
  TypeOfBlocksOfProperty,
  TypeOfProperties,
} from '../interfaces/ubications';
import { CreateUserSchema } from '../schemas/create-user-schema';
import { EditUserSchema } from '../schemas/edit-user-schema';
import { validateAndFormatField } from '../utils/user-ubication-fields-format';

/**
 * Creates a new user by sending a POST request to the /v1/users endpoint.
 *
 * @param {FormData} formData - The form data containing the service information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function createUser(formData: FormData): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const namePropertyType = validateAndFormatField(
      rawFormData['address.namePropertyType'].toString(),
      rawFormData['address.propertyType'].toString(),
      TypeOfProperties
    );

    const blockOrInteriorName = validateAndFormatField(
      rawFormData['address.blockOrInteriorName'].toString(),
      rawFormData['address.blockOrInterior'].toString(),
      TypeOfBlocksOfProperty
    );

    const militaryCard =
      rawFormData.sex === 'Hombre' && rawFormData.hasMilitaryCard === 'si'
        ? {
            class: rawFormData['militaryCard.class'],
            number: rawFormData['militaryCard.number'],
            district: rawFormData['militaryCard.district'],
          }
        : undefined;

    const data = parse(CreateUserSchema, {
      ...rawFormData,
      idDocument: {
        type: rawFormData['idDocument.type'],
        number: rawFormData['idDocument.number'],
      },
      militaryCard: militaryCard,
      address: {
        state: rawFormData['address.state'],
        municipality: rawFormData['address.municipality'],
        neighborhood: rawFormData['address.neighborhood'],
        typeOfRoad: rawFormData['address.typeOfRoad'],
        firstAddressField: rawFormData['address.firstAddressField'],
        secondAddressField: rawFormData['address.secondAddressField'],
        thirdAddressField: rawFormData['address.thirdAddressField'],
        propertyType: rawFormData['address.propertyType'],
        namePropertyType: namePropertyType,
        blockOrInterior: rawFormData['address.blockOrInterior'],
        blockOrInteriorName: blockOrInteriorName,
        observation: rawFormData['address.observation'],
      },
    });

    await axiosClient.post('/v1/users', data);

    revalidatePath('/admin/users');
    return {
      type: 'success',
      message: 'Usuario creado exitosamente',
    };
  } catch (error: any) {
    if (error instanceof ValiError) {
      return {
        type: 'error',
        messages: error.issues.map((issue) => {
          return issue.message;
        }),
      };
    }

    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}
/**
 * Edit a existing user by sending a PATCH request to the /v1/users/{userDocumentId}/role endpoint.
 *
 * @param {FormData} formData - The form data containing the service information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */

export async function editUser(
  userDocumentId: string,
  formData: FormData
): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const namePropertyType = validateAndFormatField(
      rawFormData['address.namePropertyType'].toString(),
      rawFormData['address.propertyType'].toString(),
      TypeOfProperties
    );

    const blockOrInteriorName = validateAndFormatField(
      rawFormData['address.blockOrInteriorName'].toString(),
      rawFormData['address.blockOrInterior'].toString(),
      TypeOfBlocksOfProperty
    );

    const militaryCard =
      rawFormData.sex === 'Hombre'
        ? {
            class: rawFormData['militaryCard.class'],
            number: rawFormData['militaryCard.number'],
            district: rawFormData['militaryCard.district'],
          }
        : undefined;

    const data = parse(EditUserSchema, {
      ...rawFormData,
      idDocument: {
        type: rawFormData['idDocument.type'],
        number: rawFormData['idDocument.number'],
      },
      militaryCard: militaryCard,
      address: {
        state: rawFormData['address.state'],
        municipality: rawFormData['address.municipality'],
        neighborhood: rawFormData['address.neighborhood'],
        typeOfRoad: rawFormData['address.typeOfRoad'],
        firstAddressField: rawFormData['address.firstAddressField'],
        secondAddressField: rawFormData['address.secondAddressField'],
        thirdAddressField: rawFormData['address.thirdAddressField'],
        propertyType: rawFormData['address.propertyType'],
        namePropertyType: namePropertyType,
        blockOrInterior: rawFormData['address.blockOrInterior'],
        blockOrInteriorName: blockOrInteriorName,
        observation: rawFormData['address.observation'],
      },
    });

    await axiosClient.patch(`/v1/users/${userDocumentId}`, data);

    revalidatePath('/admin/users');

    return {
      type: 'success',
      message: 'Usuario editado exitosamente',
    };
  } catch (error: any) {
    if (error instanceof ValiError) {
      return {
        type: 'error',
        messages: error.issues.map((issue) => {
          return issue.message;
        }),
      };
    }

    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}

/**
 * Disables a user by sending a PATCH request to the /v1/users/{userDocumentId} endpoint.
 *
 * @param {string} userDocumentId - The ID of the user to be disabled.
 * @return {Promise<{type: "success" | "error", message?: string}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function disableUser(userDocumentId: string): Promise<{
  type: 'success' | 'error';
  message?: string;
}> {
  try {
    await axiosClient.patch(`/v1/users/${userDocumentId}`, {
      isActive: false,
    });

    revalidatePath('/admin/users');

    return {
      type: 'success',
      message: 'Usuario deshabilitado exitosamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}
