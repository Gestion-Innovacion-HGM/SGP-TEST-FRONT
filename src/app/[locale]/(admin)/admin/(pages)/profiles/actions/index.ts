'use server';

import { revalidatePath } from 'next/cache';
import { ValiError, parse } from 'valibot';

import { axiosClient } from '@/services/axios-client';

import { CreateProfileSchema } from '../schemas/create-profile';

/**
 * Creates a new profile by sending a POST request to the /v1/profiles endpoint.
 *
 * @param {FormData} formData - The form data containing the profile information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function createProfile(formData: FormData): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateProfileSchema, rawFormData);
    await axiosClient.post('/v1/profiles', data);

    revalidatePath('/admin/profiles');
    return {
      type: 'success',
      message: 'Perfil creado exitosamente',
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
 * Edits a profile by sending a PATCH request to the /v1/profiles/:profileId endpoint.
 *
 * @param {string} profileId - The ID of the profile to be edited.
 * @param {FormData} formData - The form data containing the profile information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function editProfile(
  profileId: string,
  formData: FormData
): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateProfileSchema, rawFormData);
    await axiosClient.patch(`/v1/profiles/${profileId}`, data);

    revalidatePath('/admin/profiles');
    return {
      type: 'success',
      message: 'Perfil editado exitosamente',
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
 * Disables a profile by sending a PATCH request to the /v1/profiles/:profileId endpoint.
 *
 * @param {string} profileId - The ID of the profile to be disabled.
 * @return {Promise<{type: "success" | "error", message?: string}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function disableProfile(profileId: string): Promise<{
  type: 'success' | 'error';
  message?: string;
}> {
  try {
    await axiosClient.patch(`/v1/profiles/${profileId}`, {
      isActive: false,
    });

    revalidatePath('/admin');
    return {
      type: 'success',
      message: 'Perfil desactivado exitosamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}
