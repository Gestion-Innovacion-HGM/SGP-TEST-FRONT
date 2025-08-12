'use server';

import { revalidatePath } from 'next/cache';
import { ValiError, parse } from 'valibot';

import { axiosClient } from '@/services/axios-client';

import { CreateRequisiteSchema } from '../schemas/create-requisite';

/**
 * Creates a new requisite by sending a POST request to the /v1/requisites endpoint.
 *
 * @param {FormData} formData - The form data containing the requisite information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function createRequisite(formData: FormData): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateRequisiteSchema, {
      ...rawFormData,
      isValidityRequired: rawFormData.isValidityRequired === 'true',
      validityValue: rawFormData.validityValue
        ? Number(rawFormData.validityValue)
        : undefined,
      validityUnit: rawFormData.validityUnit || undefined,
    });
    await axiosClient.post('/v1/requisites', { ...data, isActive: true });

    revalidatePath('/admin/requisites');

    return {
      type: 'success',
      message: 'Requisito creado exitosamente',
    };
  } catch (error: any) {
    if (error instanceof ValiError) {
      return {
        type: 'error',
        messages: error.issues.map(
          ({ message }: { message: string }) => message
        ),
      };
    }

    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}

/**
 * Edits a requisite by sending a PATCH request to the /v1/requisites/:requisiteId endpoint.
 *
 * @param {string} requisiteId - The ID of the requisite to be edited.
 * @param {FormData} formData - The form data containing the requisite information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function editRequisite(
  requisiteId: string,
  formData: FormData
): Promise<{
  type: 'success' | 'error';
  messages?: string | string[];
  message?: string;
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateRequisiteSchema, {
      ...rawFormData,
      isValidityRequired: rawFormData.isValidityRequired === 'true',
      validityValue: Number(rawFormData.validityValue),
      validityUnit: rawFormData.validityUnit,
    });
    await axiosClient.patch(`/v1/requisites/${requisiteId}`, data);

    revalidatePath('/admin/requisites');

    return {
      type: 'success',
      message: 'Requisito editado exitosamente',
    };
  } catch (error) {
    if (error instanceof ValiError) {
      return {
        type: 'error',
        messages: error.issues.map(
          ({ message }: { message: string }) => message
        ),
      };
    }

    return {
      type: 'error',
      message: 'Ha ocurrido un error',
    };
  }
}

/**
 * Disables a requisite by sending a PATCH request to the /v1/requisites/:requisiteId endpoint.
 *
 * @param {string} requisiteId - The ID of the requisite to be disabled.
 * @return {Promise<{type: "success" | "error", message?: string}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function disableRequisite(requisiteId: string): Promise<{
  type: 'success' | 'error';
  message?: string;
}> {
  try {
    await axiosClient.patch(`/v1/requisites/${requisiteId}`, {
      isActive: false,
    });

    revalidatePath('/admin/requisites');

    return {
      type: 'success',
      message: 'Requisito desactivado exitosamente',
    };
  } catch (error) {
    return {
      type: 'error',
      message: 'Ha ocurrido un error',
    };
  }
}
