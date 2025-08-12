'use server';

import { revalidatePath } from 'next/cache';
import { ValiError, parse } from 'valibot';

import { axiosClient } from '@/services/axios-client';

import { CreateFloorSchema } from '../schemas/create-floor';

/**
 * Creates a new floor by sending a POST request to the /v1/floors endpoint.
 *
 * @param {FormData} formData - The form data containing the floor information.
 * @return {Promise<{ type: "error" | "success"; message?: string | string[]; messages?: string | string[]; }>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function createFloor(formData: FormData): Promise<{
  type: 'error' | 'success';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateFloorSchema, rawFormData);
    await axiosClient.post('/v1/floors', data);

    revalidatePath('/admin/locations/floors');
    return {
      type: 'success',
      message: 'Piso creado exitosamente',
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
 * Edits a floor by sending a PATCH request to the /v1/floors/:floorId endpoint.
 *
 * @param {string} floorId - The ID of the floor to be edited.
 * @param {FormData} formData - The form data containing the floor information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function editFloor(
  floorId: string,
  formData: FormData
): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateFloorSchema, rawFormData);
    await axiosClient.patch(`/v1/floors/${floorId}`, data);

    revalidatePath('/admin/locations/floors');
    return {
      type: 'success',
      message: 'Piso editado exitosamente',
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
 * Disables a floor by sending a PATCH request to the /v1/floors/:floorId endpoint.
 *
 * @param {string} floorId - The ID of the floor to be disabled.
 * @return {Promise<{type: "success" | "error", message?: string}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function disableFloor(floorId: string): Promise<{
  type: 'success' | 'error';
  message?: string;
}> {
  try {
    await axiosClient.patch(`/v1/floors/${floorId}`, {
      isActive: false,
    });

    revalidatePath('/admin/locations/floors');

    return {
      type: 'success',
      message: 'Piso deshabilitado exitosamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}
