import { axiosClient } from '@/services/axios-client';

import { IRequisites } from '../interfaces/requisites';

/**
 * Retrieves requisites from the API.
 *
 * @param {number} [page] The page number to retrieve.
 * @param {number} [size] The size of the page.
 * @param {Partial<Record<"name", string>>} [search] The search parameters.
 * @returns {Promise<{ items: IRequisites[]; count: number }>} The retrieved requisites.
 */
export async function getRequisites(
  page?: number,
  size?: number,
  search?: Partial<Record<'name', string>>
): Promise<{ items: IRequisites[]; count: number }> {
  try {
    const params = new URLSearchParams();

    if (page) params.append('page', page.toString());
    if (size) params.append('size', size.toString());

    if (search) {
      Object.entries(search).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }

    const { data } = await axiosClient.get<{
      items: IRequisites[];
      count: number;
    }>(`/v1/requisites?${params.toString()}`);

    const activeData = data.items.filter((item) => item.isActive === true);

    return {
      items: activeData,
      count: data.count,
    };
  } catch (error: any) {
    return {
      items: [],
      count: 0,
    };
  }
}
