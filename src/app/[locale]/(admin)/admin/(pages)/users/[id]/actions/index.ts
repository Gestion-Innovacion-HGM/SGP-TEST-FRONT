'use server';

import { revalidatePath } from 'next/cache';

import { axiosClient } from '@/services/axios-client';

/**
 * Modifica la fecha de expiración de un documento
 *
 * @param {string} userDocumentId - El id del documento del usuario
 * @param {string} documentName - El nombre del documento
 * @param {string} expirationDate - La fecha de expiraci n en formato ISO
 * @returns {Promise<{type: "success" | "error", message: string}>} - Un objeto con un mensaje de  xito o error
 */
export async function handleDocumentExpedition(
  userDocumentId: string,
  documentName: string,
  filename: string,
  expeditionDate: string,
): Promise<{ type: 'success' | 'error'; message: string }> {
  try {
    await axiosClient.patch(
      `/v1/attachments/expedition-date`,
      {
        documentNumber: userDocumentId,
        documentName,
        expeditionDate: expeditionDate.split("/").reverse().join("-"),
        filename,
      }
    );

    revalidatePath(`/v1/admin/users/${userDocumentId}`);

    return {
      type: 'success',
      message: 'La fecha de expedición de este documento ha sido actualizada',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}

/**
 * Updates the status of an attachment for a user document.
 *
 * @param {string} userDocumentId - The ID of the user document.
 * @param {string} filename - The name of the attachment file.
 * @param {string} status - The new status of the attachment.
 * @returns {Promise<{type: "success" | "error", message: string | string[]}>} - A promise with a success or error message.
 */
export async function handleAttachmentStatus(
  userDocumentId: string,
  filename: string,
  status: string
): Promise<{ type: 'success' | 'error'; message: string | string[] }> {
  try {
    await axiosClient.patch(
      `/v1/attachments/${userDocumentId}/${filename}/status`,
      {
        status,
      }
    );

    revalidatePath(`/v1/admin/users/${userDocumentId}`);

    return {
      type: 'success',
      message: 'Estado actualizado correctamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}

/**
 * Updates the status of a user document.
 *
 * @param {string} userId - The ID of the user.
 * @param {string} documentName - The name of the document.
 * @param {string} status - The new status of the document.
 * @returns {Promise<{ type: "success" | "error"; message: string }>} - A promise with a success or error message.
 */
export async function handleDocumentStatus(
  userId: string,
  documentName: string,
  status: string,
  message?: string,
  collaboratorEmail?: string
): Promise<{ type: 'success' | 'error'; message: string }> {
  try {
    await axiosClient.patch(
      `/v1/documents/${userId}/update-state/${documentName}`,
      {
        state: status,
        rejectionMessage: message,
      }
    );

    if (status === 'RECHAZADO') {
      await axiosClient.post('/v1/attachments/send-email', {
        email: collaboratorEmail,
        userId: userId,
        details: 'test',
        messageType: 'revisor',
      });
    }

    revalidatePath(`/v1/admin/users/${userId}`);

    return {
      type: 'success',
      message: 'Estado actualizado correctamente',
    };
  } catch (error: any) {
    return {
      type: 'error',
      message: error.response?.data?.message || 'Ha ocurrido un error',
    };
  }
}
