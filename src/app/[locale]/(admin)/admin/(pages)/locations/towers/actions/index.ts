'use server';

import { revalidatePath } from 'next/cache';
import { ValiError, parse } from 'valibot';

import { axiosClient } from '@/services/axios-client';

import { CreateTowerSchema } from '../schemas/create-tower';

/**
 * Creates a new tower by sending a POST request to the /v1/towers endpoint.
 *
 * @param {FormData} formData - The form data containing the tower information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function createTower(formData: FormData): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateTowerSchema, rawFormData);
    await axiosClient.post('/v1/towers', data);

    revalidatePath('/admin/locations/towers');
    return {
      type: 'success',
      message: 'Torre creada exitosamente',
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
 * Edits an existing tower by sending a PATCH request to the /v1/towers/:towerId endpoint.
 *
 * @param {string} towerId - The ID of the tower to be edited.
 * @param {FormData} formData - The form data containing the tower information.
 * @return {Promise<{type: "error" | "success", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function editTower(
  towerId: string,
  formData: FormData
): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateTowerSchema, rawFormData);
    await axiosClient.patch(`/v1/towers/${towerId}`, data);

    revalidatePath('/admin/locations/towers');
    return {
      type: 'success',
      message: 'Torre editada exitosamente',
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
 * Disables an existing tower by sending a PATCH request to the /v1/towers/:towerId endpoint.
 *
 * @param {string} towerId - The ID of the tower to be disabled.
 * @return {Promise<{type: "error" | "success", message?: string}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function disableTower(towerId: string): Promise<{
  type: 'success' | 'error';
  message?: string;
}> {
  try {
    await axiosClient.patch(`/v1/towers/${towerId}`, {
      isActive: false,
    });

    revalidatePath('/admin/locations/towers');

    return {
      type: 'success',
      message: 'Torre deshabilitada exitosamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}
