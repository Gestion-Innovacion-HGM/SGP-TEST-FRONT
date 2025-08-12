import { jwtDecode } from 'jwt-decode';
import { Session } from 'next-auth';

import { auth } from '@/auth';
import { axiosClient } from '@/services/axios-client';

/**
 * Retrieves a user profile from the API.
 *
 * @param {string} id - The ID of the user to retrieve.
 * @returns {Promise<any>} The retrieved user profile.
 */
export const getUserProfile = async (id: string): Promise<any> => {
  try {
    // Get the user profile from the API
    const { data } = await axiosClient.get(`/v1/users?id=${id}`);

    // Return the retrieved user profile
    return data;
  } catch (error: any) {
    // Return an error message if the request fails
    return error.response?.data?.message || 'Ha ocurido un error';
  }
};

/**
 * Retrieves the current user session.
 *
 * @returns {Promise<UserSession | null>} The current user session or null if no session exists.
 */
export const getUserSession = async (): Promise<UserSession | null> => {
  try {
    // Get the session from the "next-auth" libraryx
    const session: Session | null = await auth();

    // If the session does not exist or the access token is not present, return null
    if (!session || !session.user.accessToken) {
      return null;
    }

    // Decode the access token to get the user session
    return jwtDecode(session.user.accessToken) as UserSession;
  } catch (error: any) {
    // Return an error message if the request fails
    return error.response?.data?.message || 'Ha ocurido un error';
  }
};

/**
 * Represents a decoded user session.
 */
export interface UserSession {
  sub: string;
  exp: number;
  iat: number;
  roles: string[];
}
