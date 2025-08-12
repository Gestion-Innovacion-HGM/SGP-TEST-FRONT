import { axiosClient } from '@/services/axios-client';

import { IServices } from '../../services/interfaces/services';
import { IUsers } from '../interfaces/users';

/**
 * Retrieves users from the API.
 *
 * @param {number} [page] The page number to retrieve.
 * @param {number} [size] The size of the page.
 * @param {Partial<Record<"firstName" | "secondName" | "surname" | "secondSurname" | "fullName" | "email" | "idNumber", string>>} [search] The search parameters.
 * @returns {Promise<{ items: IUsers[]; count: number }>} The retrieved users.
 */
export async function getUsers(
  page?: number,
  size?: number,
  search?: Partial<
    Record<
      | 'firstName'
      | 'secondName'
      | 'surname'
      | 'secondSurname'
      | 'fullName'
      | 'email'
      | 'idNumber',
      string
    >
  >
): Promise<{ items: IUsers[]; count: number }> {
  try {
    const params = new URLSearchParams();

    if (page) params.append('page', page.toString());
    if (size) params.append('size', size.toString());

    if (search) {
      Object.entries(search).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }

    const { data } = await axiosClient.get<{ items: IUsers[]; count: number }>(
      `/v1/users?${params.toString()}`
    );

    const activeUsers = data.items.filter((user) => user.isActive === true);

    return {
      items: activeUsers,
      count: data.count,
    };
  } catch (error: any) {
    return {
      items: [],
      count: 0,
    };
  }
}

/**
 * Retrieves departments from the API.
 *
 * @returns {Promise<string[]>} The retrieved departments.
 */
export async function getDepartments(): Promise<string[]> {
  try {
    const { data } = await axiosClient.get<string[]>(
      '/v1/ubications/departments'
    );

    return data;
  } catch (error: any) {
    return error?.response?.data?.message || 'Ha ocurido un error';
  }
}

/**
 * Retrieves municipalities for a given department from the API.
 *
 * @param {string} departmentId - The ID of the department to retrieve municipalities for.
 * @return {Promise<string[]>} An array of municipality names.
 */
export async function getMunicipalities(
  departmentId: string
): Promise<string[]> {
  if (!departmentId) return [];

  try {
    const { data } = await axiosClient.get<string[]>(
      `/v1/ubications/departments/${departmentId}/municipalities`
    );

    return data;
  } catch (error: any) {
    return error?.response?.data?.message || 'Ha ocurido un error';
  }
}

