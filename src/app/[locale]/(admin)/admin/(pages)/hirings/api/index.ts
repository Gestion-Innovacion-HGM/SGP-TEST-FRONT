import { axiosClient } from '@/services/axios-client';

import { IHirings } from '../interfaces/hirings';

/**
 * Retrieves hirings from the API.
 *
 * @param {number} [page] The page number to retrieve.
 * @param {number} [size] The size of the page.
 * @param {Partial<Record<"type", string>>} [search] The search parameters.
 * @returns {Promise<{ items: IHirings[]; count: number }>} The retrieved hirings.
 */
export async function getHirings(
  page?: number,
  size?: number,
  search?: Partial<Record<'type', string>>
): Promise<{ items: IHirings[]; count: number }> {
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
      items: IHirings[];
      count: number;
    }>(`/v1/hirings?${params.toString()}`);

    const activeHirings = data.items.filter(
      (hiring) => hiring.isActive === true
    );

    return {
      items: activeHirings,
      count: data.count,
    };
  } catch (error: any) {
    return {
      items: [],
      count: 0,
    };
  }
}
