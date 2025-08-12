import { axiosClient } from '@/services/axios-client';

import { IServices } from '../interfaces/services';

/**
 * Retrieves services from the API.
 *
 * @param {number} [page] The page number to retrieve.
 * @param {number} [size] The size of the page.
 * @param {Partial<Record<"category" | "name" | "code" | "costCenter", string>>} [search] The search parameters.
 * @returns {Promise<{ items: IServices[]; count: number }>} The retrieved services.
 */
export async function getServices(
  page?: number,
  size?: number,
  search?: Partial<Record<'category' | 'name' | 'code' | 'costCenter', string>>
): Promise<{ items: IServices[]; count: number }> {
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
      items: IServices[];
      count: number;
    }>(`/v1/services?${params.toString()}`);

    const activeServices = data.items.filter(
      (service) => service.isActive === true
    );

    return {
      items: activeServices,
      count: data.count,
    };
  } catch (error: any) {
    return {
      items: [],
      count: 0,
    };
  }
}
