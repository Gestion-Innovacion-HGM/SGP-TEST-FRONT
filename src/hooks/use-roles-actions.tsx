import { useLocale } from 'next-intl';
import { usePathname } from 'next/navigation';

import useRoutes from './use-routes';

export default function useRolesActions() {
  const { adminRoutes } = useRoutes();
  const pathname = usePathname();
  const locale = useLocale();
  const normalizedPathname = pathname.replace(`/${locale}`, '');

  function isRestrictedRoute() {
    return adminRoutes.some(({ route }) => {
      return route.includes(normalizedPathname);
    });
  }

  /**
   * Check if a user can perform an action in the system, based on their roles and the target roles.
   * @param {Object} options - An object with the following properties:
   *   - roles: An array of the user's roles.
   *   - action: The action that the user wants to perform (e.g. "create", "update", "view").
   *   - targetRoles: An array of the target roles that the user wants to perform the action on.
   * @returns {Boolean|null} - If the user can perform the action, returns true. If the user cannot
   *   perform the action, returns false. If the action is not allowed according to the
   *   userCreationPermissions object, returns null.
   */
  function canPerformAction({
    roles,
    action,
    targetRoles,
  }: {
    roles: string[];
    action: string;
    targetRoles?: string[];
  }) {
    /**
     * An object that defines the permissions for creating new users, based on the user's role.
     * For example, a SUPERUSUARIO can create users with the roles MODERADOR, COORDINADOR, and
     * COLABORADOR, while a MODERADOR can only create users with the roles COORDINADOR and
     * COLABORADOR.
     */
    const userCreationPermissions = {
      SUPERUSUARIO: ['MODERADOR', 'COORDINADOR', 'COLABORADOR'],
      MODERADOR: ['COORDINADOR', 'COLABORADOR'],
      COORDINADOR: ['COLABORADOR'],
    };

    // If the action is "view", allow it for everyone.
    if (action === 'view') {
      return true;
    }

    // Iterate over the user's roles and check if they have permission to perform the action.
    for (let role of roles) {
      if (action === 'create') {
        // If the user is trying to create a new user, check if they have permission to create
        // users with the target roles.
        if (
          isRestrictedRoute() &&
          normalizedPathname.startsWith('/admin/users')
        ) {
          if (userCreationPermissions[role as keyof typeof userCreationPermissions]) {
            const hasPermission = userCreationPermissions[role as keyof typeof userCreationPermissions];

            return hasPermission;
          }
        }

        // If the user is a SUPERUSUARIO or a MODERADOR, allow them to create any user.
        if (role === 'SUPERUSUARIO' || role === 'MODERADOR') {
          return true;
        }
      }

      if (action === 'update') {
        // If the user is trying to update a user, check if they have permission to update users with the target roles.
        if (isRestrictedRoute() && pathname.startsWith('/admin/users')) {
          // Iterate over the target roles and check if the user has permission to update users with those roles.
          for (let targetRole of targetRoles || []) {
            if (role === 'SUPERUSUARIO') {
              if (targetRole === 'SUPERUSUARIO') {
                // A SUPERUSUARIO cannot update another SUPERUSUARIO.
                return null;
              }

              if (targetRole === 'COLABORADOR') {
                // A SUPERUSUARIO can update users with the role COLABORADOR to have the roles MODERADOR or COORDINADOR.
                return ['MODERADOR', 'COORDINADOR'];
              }

              if (targetRole === 'COORDINADOR') {
                // A SUPERUSUARIO can update users with the role COORDINADOR to have the role MODERADOR.
                return ['MODERADOR'];
              }
            }

            if (role === 'MODERADOR') {
              if (targetRole === 'SUPERUSUARIO' || targetRole === 'MODERADOR') {
                // A MODERADOR cannot update a SUPERUSUARIO or another MODERADOR.
                return null;
              }

              if (targetRole === 'COLABORADOR') {
                // A MODERADOR can update users with the role COLABORADOR to have the role COORDINADOR.
                return ['COORDINADOR'];
              }
            }
          }
        }
      }
    }

    // If the user does not have permission to perform the action, return false.
    return false;
  }

  return {
    canPerformAction,
  };
}
