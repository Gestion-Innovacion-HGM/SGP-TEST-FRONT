import { axiosClient } from '@/services/axios-client';

import { IFloors } from '../interfaces/floors';

/**
 * Retrieves floors from the API.
 *
 * @param {number} [page] The page number to retrieve.
 * @param {number} [size] The size of the page.
 * @param {Partial<Record<"name", string>>} [search] The search parameters.
 * @returns {Promise<{ items: IFloor[]; count: number }>} The retrieved floors.
 */
export async function getFloors(
  page?: number,
  size?: number,
  search?: Partial<Record<'name', string>>
): Promise<{ items: IFloors[]; count: number }> {
  try {
    const params = new URLSearchParams();

    if (page) params.append('page', page.toString());
    if (size) params.append('size', size.toString());

    if (search) {
      Object.entries(search).forEach(([key, value]) => {
        if (value) params.append(key, value);
      });
    }

    const { data } = await axiosClient.get<{ items: IFloors[]; count: number }>(
      `/v1/floors?${params.toString()}`
    );

    const activeFloors = data.items.filter((floor) => floor.isActive);

    return {
      items: activeFloors,
      count: data.count,
    };
  } catch (error: any) {
    return {
      items: [],
      count: 0,
    };
  }
}
