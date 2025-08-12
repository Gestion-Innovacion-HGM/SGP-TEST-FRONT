'use server';

import { revalidatePath } from 'next/cache';
import { ValiError, parse } from 'valibot';

import { axiosClient } from '@/services/axios-client';

import { CreateGroupSchema } from '../schemas/create-group';

/**
 * Creates a new group by sending a POST request to the /v1/groups endpoint.
 *
 * @param {FormData} formData - The form data containing the group information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function createGroup(formData: FormData): Promise<{
  type: 'error' | 'success';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateGroupSchema, rawFormData);

    await axiosClient.post('/v1/groups', data);

    revalidatePath('/admin/groups');

    return {
      type: 'success',
      message: 'Grupo creado exitosamente',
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
 * Edits an existing group by sending a PATCH request to the /v1/groups/:groupId endpoint.
 *
 * @param {string} groupId - The ID of the group to be edited.
 * @param {FormData} formData - The form data containing the group information.
 * @return {Promise<{type: "error" | "success", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function editGroup(
  groupId: string,
  formData: FormData
): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateGroupSchema, rawFormData);

    await axiosClient.patch(`/v1/groups/${groupId}`, data);

    revalidatePath('/admin/groups');

    return {
      type: 'success',
      message: 'Grupo editado exitosamente',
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
 * Disables a group by sending a PATCH request to the /v1/groups/{groupId} endpoint.
 *
 * @param {string} groupId - The ID of the group to be disabled.
 * @return {Promise<{type: "success" | "error", message?: string}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function disableGroup(groupId: string): Promise<{
  type: 'success' | 'error';
  message?: string;
}> {
  try {
    await axiosClient.patch(`/v1/groups/${groupId}`, {
      isActive: false,
    });

    revalidatePath('/admin/groups');

    return {
      type: 'success',
      message: 'Grupo deshabilitado exitosamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}
