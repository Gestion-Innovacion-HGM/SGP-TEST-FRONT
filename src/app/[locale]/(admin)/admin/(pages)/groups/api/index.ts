import { axiosClient } from '@/services/axios-client';

import { IGroups } from '../interfaces/groups';

/**
 * Retrieves groups from the API.
 *
 * @param {number} [page] The page number to retrieve.
 * @param {number} [size] The size of the page.
 * @param {Partial<Record<"name", string>>} [search] The search parameters.
 * @returns {Promise<{ items: IGroups[]; count: number }>} The retrieved groups.
 */
export async function getGroups(
  page?: number,
  size?: number,
  search?: Partial<Record<'name', string>>
): Promise<{ items: IGroups[]; count: number }> {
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
      items: IGroups[];
      count: number;
    }>(`/v1/groups?${params.toString()}`);

    const activeGroups = data.items.filter((group) => group.isActive);

    return {
      items: activeGroups,
      count: data.count,
    }
  } catch (error: any) {
    return { items: [], count: 0 };
  }
}
