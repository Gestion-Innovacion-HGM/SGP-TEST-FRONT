import { axiosClient } from '@/services/axios-client';

import { IProfiles } from '../interfaces/profiles';

/**
 * Retrieves profiles from the API.
 *
 * @param {number} [page] The page number to retrieve.
 * @param {number} [size] The size of the page.
 * @param {Partial<Record<"name", string>>} [search] The search parameters.
 * @returns {Promise<{ items: IProfiles[]; count: number }>} The retrieved profiles.
 */
export async function getProfiles(
  page?: number,
  size?: number,
  search?: Partial<Record<'name', string>>
): Promise<{ items: IProfiles[]; count: number }> {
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
      items: IProfiles[];
      count: number;
    }>(`/v1/profiles?${params.toString()}`);

    const activeProfiles = data.items.filter(
      (profile) => profile.isActive === true
    );

    return {
      items: activeProfiles,
      count: data.count,
    };
  } catch (error: any) {
    return {
      items: [],
      count: 0,
    };
  }
}
