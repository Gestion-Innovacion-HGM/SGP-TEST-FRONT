'use client';

import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from '@nextui-org/react';
import { IconMenu } from '@tabler/icons-react';
import { Session } from 'next-auth';
import { useTranslations } from 'next-intl';
import Link from 'next/link';

import { useSidebarStore } from '@/store/sidebar';

import NotificationButton from './notification-button';

export default function NavBar({ session }: { session: Session | null }) {
  const setCollapsed = useSidebarStore((state) => state.toggleSidebar);
  const t = useTranslations('Navbar');

  return (
    <Navbar position="static">
      <NavbarContent className="md:hidden">
        <NavbarItem>
          <button onClick={setCollapsed} className="md:hidden">
            <IconMenu />
          </button>
        </NavbarItem>
      </NavbarContent>
      <NavbarBrand>
        <p className="font-bold text-inherit">SGP</p>
      </NavbarBrand>
      <NavbarContent className="hidden sm:flex gap-4" justify="center">
        <NavbarItem>
          <Link color="foreground" href="/">
            {t('home')}
          </Link>
        </NavbarItem>
      </NavbarContent>
      <NavbarContent justify="end">
        <NotificationButton />
      </NavbarContent>
    </Navbar>
  );
}
