import axios from 'axios';

import { auth } from '@/auth';
import { BASE_URL } from '@/utils/constants';

export const axiosClient = axios.create({
  baseURL: BASE_URL,
});

/**
 * Intercept all requests and add the access token to the Authorization header.
 * If there is no session, remove the Authorization header.
 *
 * @param {Object} config - The request configuration.
 * @returns {Object} The modified request configuration.
 */
axiosClient.interceptors.request.use(
  async (config) => {
    const session = await auth();

    // If there is a session, add the access token to the Authorization header
    if (session) {
      config.headers.Authorization = `Bearer ${session?.user.accessToken}`;
    } else {
      // If there is no session, remove the Authorization header
      delete axiosClient.defaults.headers.common.Authorization;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Intercept all responses and rethrow the error if it is an AxiosError.
 *
 * @param {Object} response - The response object.
 * @returns {Object} The response object.
 */
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);
