import { axiosClient } from '@/services/axios-client';

import { IDocuments } from '../interfaces/documents';

/**
 * Retrieves the documents for a user with the given ID from the API.
 *
 * @param {string} id - The ID of the user.
 * @returns {Promise<IDocuments[]>} - The retrieved documents or an error message.
 */
export async function getUserDocuments(id: string): Promise<IDocuments[]> {
  try {
    const { data } = await axiosClient.get<IDocuments[]>(`/v1/documents/${id}`);

    return data;
  } catch (error: any) {
    return error.response?.data?.message || 'Ha ocurido un error';
  }
}
