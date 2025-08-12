'use server';

import { revalidatePath } from 'next/cache';
import { ValiError, parse } from 'valibot';

import { axiosClient } from '@/services/axios-client';

import { CreateServiceSchema } from '../schemas/create-service';

/**
 * Creates a new service by sending a POST request to the /v1/services endpoint.
 *
 * @param {FormData} formData - The form data containing the service information.
 * @return {Promise<{type: "success" | "error", message?: string | string[], messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function createService(formData: FormData): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateServiceSchema, {
      ...rawFormData,
      locations: JSON.parse(rawFormData.locations as string),
    });

    await axiosClient.post('/v1/services', data);

    revalidatePath('/admin/services');
    return {
      type: 'success',
      message: 'Servicio creado exitosamente',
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
      message: error.response?.data?.message || 'Ha ocurido un error',
    };
  }
}

/**
 * Edits an existing service by sending a PATCH request to the /v1/services/:serviceId endpoint.
 *
 * @param {string} serviceId - The ID of the service to be edited.
 * @param {FormData} formData - The form data containing the service information.
 * @return {Promise<{type: "success" | "error", message?: string, messages?: string | string[]}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function editService(
  serviceId: string,
  formData: FormData
): Promise<{
  type: 'success' | 'error';
  message?: string;
  messages?: string | string[];
}> {
  const rawFormData = Object.fromEntries(formData.entries());

  try {
    const data = parse(CreateServiceSchema, {
      ...rawFormData,
      locations: JSON.parse(rawFormData.locations as string),
    });
    await axiosClient.patch(`/v1/services/${serviceId}`, data);

    revalidatePath('/admin/services');

    return {
      type: 'success',
      message: 'Servicio editado exitosamente',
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
      message: error.response?.data?.message || 'Ha ocurido un error',
    };
  }
}

/**
 * Disables a service by sending a PATCH request to the /v1/services/{serviceId} endpoint.
 *
 * @param {string} serviceId - The ID of the service to be disabled.
 * @return {Promise<{type: "success" | "error", message?: string}>} An object indicating the result of the operation, either a success message or an error message.
 */
export async function disableService(serviceId: string): Promise<{
  type: 'success' | 'error';
  message?: string;
}> {
  try {
    await axiosClient.patch(`/v1/services/${serviceId}`, {
      isActive: false,
    });

    revalidatePath('/admin/services');

    return {
      type: 'success',
      message: 'Servicio desactivado exitosamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurido un error',
    };
  }
}
