'use server';

import { revalidatePath } from 'next/cache';

import { axiosClient } from '@/services/axios-client';
import { getUserSession } from '@/utils/user-session';

/**
 * Uploads a file to the server as an attachment to the user's document
 *
 * @param {FormData} formData - The form data containing the file and document name
 * @returns {Promise<{ type: "success" | "error"; message: string }>} - A promise with a success or error message
 */
export async function uploadFile(
  formData: FormData
): Promise<{ type: 'success' | 'error'; message: string }> {
  const file = formData.get('file') as File | null;
  const documentName = formData.get('documentName') as string | null;

  // Validate the data
  if (!file || !documentName) {
    return {
      type: 'error',
      message: 'Por favor, seleccione un archivo',
    };
  }

  if (!(file instanceof File)) {
    return {
      type: 'error',
      message: 'El valor obtenido no es un archivo',
    };
  }

  try {
    // Get the user session
    const session = await getUserSession();

    // Create a new FormData object
    const data = new FormData();
    data.append('userId', session?.sub || '');
    data.append('documentName', documentName);
    data.append('file', file);

    // Send the request to the server
    await axiosClient.post(`/v1/attachments`, data);

    // Revalidate the dashboard page
    revalidatePath('/dashboard');

    return {
      type: 'success',
      message: 'Archivo subido exitosamente',
    };
  } catch (error: any) {
    // Handle any errors that occur
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}

export async function editFile(formData: FormData) {
  const file = formData.get('file') as File | null;
  const documentName = formData.get('documentName') as string | null;

  if (!file || !documentName) {
    return {
      type: 'error',
      message: 'Por favor, seleccione un archivo y un nombre de documento',
    };
  }

  try {
    const session = await getUserSession();

    await axiosClient.patch(
      `/v1/attachments/${session?.sub}/${documentName}/replace`,
      formData
    );

    revalidatePath('/dashboard');
    return {
      type: 'success',
      message: 'Archivo editado exitosamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}

export async function sendMessageToReviewer(
  reviewerEmail: string,
  userId: string
) {
  try {
    await axiosClient.post('/v1/attachments/send-email', {
      email: reviewerEmail,
      userId: userId,
      userDetails: 'test',
      messageType: 'collaborator',
    });

    return {
      type: 'success',
      message: 'Email enviado exitosamente',
    };
  } catch (error) {
    return {
      type: 'error',
      message: 'Ha ocurrido un error',
    };
  }
}
