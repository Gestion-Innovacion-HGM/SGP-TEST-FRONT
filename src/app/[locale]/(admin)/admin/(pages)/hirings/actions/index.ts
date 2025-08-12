'use server';

import { revalidatePath } from 'next/cache';
import { ValiError, parse } from 'valibot';

import { axiosClient } from '@/services/axios-client';

import { CreateHiringSchema } from '../schemas/create-hiring';

/**
 * Creates a new hiring by sending a POST request to the /v1/hirings endpoint.
 *
 * @param {FormData} formData - The form data containing the hiring information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function createHiring(formData: FormData): Promise<{
  type: 'error' | 'success';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateHiringSchema, rawFormData);
    await axiosClient.post('/v1/hirings', {
      ...data,
      isActive: true,
    });

    revalidatePath('/admin/hirings');
    return {
      type: 'success',
      message: 'Contrato creado exitosamente',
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
 * Disables a hiring by sending a PATCH request to the /v1/hirings/:hiringId endpoint.
 *
 * @param {string} hiringId - The ID of the hiring to be disabled.
 * @return {Promise<{type: "success" | "error", message?: string}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function disableHiring(hiringId: string): Promise<{
  type: 'success' | 'error';
  message?: string;
}> {
  try {
    await axiosClient.patch(`/v1/hirings/${hiringId}`, {
      isActive: false,
    });

    revalidatePath('/admin/hirings');

    return {
      type: 'success',
      message: 'Contrato deshabilitado exitosamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}

/**
 * Edits a hiring by sending a PATCH request to the /v1/hirings/:hiringId endpoint.
 *
 * @param {string} hiringId - The ID of the hiring to be edited.
 * @param {FormData} formData - The form data containing the hiring information.
 * @return {Promise<{type: "success" | "error", message?: string, messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function editHiring(
  hiringId: string,
  formData: FormData
): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateHiringSchema, rawFormData);
    await axiosClient.patch(`/v1/hirings/${hiringId}`, data);

    revalidatePath('/admin/hirings');
    return {
      type: 'success',
      message: 'Contrato editado exitosamente',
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
