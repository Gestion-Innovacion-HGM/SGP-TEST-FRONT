import {
  IconFileInvoice,
  IconFolder,
  IconLocation,
  IconSocial,
  IconUser,
  IconUserCircle,
  IconUsersGroup,
} from '@tabler/icons-react';

/**
 * useRoutes hook
 *
 * This hook returns an object with two properties: `adminRoutes` and `userRoutes`.
 * Each property contains an array of route objects, each containing a `route`, `name`, and `icon` property.
 * The route objects are used to generate the links in the sidebar.
 *
 * @returns {{
 *   adminRoutes: Array<{
 *     route: string;
 *     name: string;
 *     icon: React.ComponentType<React.ComponentProps<any>>;
 *   }>;
 *   userRoutes: Array<{
 *     route: string;
 *     name: string;
 *     icon: React.ComponentType<React.ComponentProps<any>>;
 *   }>;
 * }}
 */
export default function useRoutes(): {
  adminRoutes: Array<{
    route: string;
    name: string;
    icon: React.ComponentType<React.ComponentProps<any>>;
  }>;
  userRoutes: Array<{
    route: string;
    name: string;
    icon: React.ComponentType<React.ComponentProps<any>>;
  }>;
} {
  /**
   * Routes for the admin user
   */
  const adminRoutes = [
    {
      route: '/admin/requisites',
      name: 'Requisites',
      icon: IconFolder,
    },
    {
      route: '/admin/locations',
      name: 'Locations',
      icon: IconLocation,
    },
    {
      route: '/admin/groups',
      name: 'Groups',
      icon: IconUsersGroup,
    },
    {
      route: '/admin/hirings',
      name: 'Hirings',
      icon: IconFileInvoice,
    },
    {
      route: '/admin/profiles',
      name: 'Profiles',
      icon: IconUserCircle,
    },
    {
      route: '/admin/services',
      name: 'Services',
      icon: IconSocial,
    },
    {
      route: '/admin/users',
      name: 'Users',
      icon: IconUser,
    },
  ];

  /**
   * Routes for the user
   */
  const userRoutes = [
    {
      route: '/dashboard',
      name: 'Dashboard',
      icon: IconUserCircle,
    },
  ];

  return {
    adminRoutes,
    userRoutes,
  };
}
