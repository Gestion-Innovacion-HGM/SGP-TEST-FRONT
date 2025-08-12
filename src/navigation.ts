import { createSharedPathnamesNavigation } from 'next-intl/navigation';

// Add locales to the router
export const locales = ['es', 'en'] as const;
export const { Link, redirect, usePathname, useRouter } =
  createSharedPathnamesNavigation({ locales });
