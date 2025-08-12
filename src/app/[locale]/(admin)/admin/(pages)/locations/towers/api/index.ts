import { axiosClient } from '@/services/axios-client';

import { ITowers } from '../interfaces/towers';

/**
 * Retrieves towers from the API.
 *
 * @param {number} [page] The page number to retrieve.
 * @param {number} [size] The size of the page.
 * @param {Partial<Record<"name", string>>} [search] The search parameters.
 * @returns {Promise<{ items: ITowers[]; count: number }>} The retrieved towers.
 */
export async function getTowers(
  page?: number,
  size?: number,
  search?: Partial<Record<'name', string>>
): Promise<{ items: ITowers[]; count: number }> {
  try {
    const params = new URLSearchParams();

    if (page) params.append('page', page.toString());
    if (size) params.append('size', size.toString());

    if (search) {
      Object.entries(search).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }

    const { data } = await axiosClient.get<{ items: ITowers[]; count: number }>(
      `/v1/towers?${params.toString()}`
    );

    const activeTowers = data.items.filter((tower) => tower.isActive);

    return {
      items: activeTowers,
      count: data.count,
    };
  } catch (error: any) {
    return {
      items: [],
      count: 0,
    };
  }
}
