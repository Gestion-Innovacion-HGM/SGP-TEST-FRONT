import { axiosClient } from '@/services/axios-client';
import { getUserSession } from '@/utils/user-session';

import { IDocuments } from '../interfaces/documents';

/**
 * Retrieves the documents for the current user from the API.
 *
 * @returns {Promise<IDocuments[]>} - The retrieved documents or an error message.
 */
export async function getUserDocuments(): Promise<IDocuments[]> {
  try {
    const session = await getUserSession();

    const { data } = await axiosClient.get<IDocuments[]>(
      `/v1/documents/${session?.sub}`
    );

    return data;
  } catch (error: any) {
    return error.response?.data?.message || 'Ha ocurido un error';
  }
}
