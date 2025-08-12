'use client';

import { Button, Tooltip } from '@nextui-org/react';
import { IconBuildingHospital } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { useSidebarStore } from '@/store/sidebar';

import SettingsDropdown from './settings-dropdown';
import { SidebarItem } from './sidebar-item';
import UserDropdown from './user-dropdown';

export default function SideBar({
  routes,
}: {
  routes: { name: string; route: string; icon: any }[];
}) {
  const tSidebar = useTranslations('Sidebar');
  const tAdmin = useTranslations('Routes.admin');
  const tUser = useTranslations('Routes.user');
  const pathname = usePathname();

  const collapsed = useSidebarStore((state) => state.sidebarOpen);
  const setCollapsed = useSidebarStore((state) => state.toggleSidebar);

  return (
    <aside className="h-screen z-[20] sticky top-0">
      {collapsed ? (
        <div
          className="bg-[rgb(15_23_42/0.3)] fixed inset-0 z-[201] opacity-80 transition-opacity md:hidden md:z-auto md:opacity-100"
          onClick={setCollapsed}
        />
      ) : null}
      <div
        className={`bg-background transition-transform h-full fixed -translate-x-full w-14 shrink-0 z-[202] overflow-y-auto border-r border-divider flex-col py-6 px-3 md:ml-0 md:flex md:static md:h-screen md:translate-x-0 ${
          collapsed
            ? 'translate-x-0 ml-0 [display:inherit] w-64 md:w-14'
            : 'translate-x-0 ml-0 [display:none]'
        }`}
      >
        <div>
          <Tooltip content={tSidebar('home')} placement="right">
            <Button
              variant="flat"
              href="/"
              as={Link}
              radius="full"
              onClick={() => setCollapsed()}
              isIconOnly
              size="sm"
            >
              <IconBuildingHospital size={15} />
              <span className="sr-only">{tSidebar('home')}</span>
            </Button>
          </Tooltip>
        </div>
        <div className="flex flex-col justify-between h-full">
          <div className="flex flex-col items-center gap-6 mt-9">
            {routes.map((route, i) => (
              <SidebarItem
                key={i}
                title={
                  pathname.includes('admin')
                    ? tAdmin(route.name.toLowerCase())
                    : tUser(route.name.toLowerCase())
                }
                icon={<route.icon />}
                isActive={pathname.includes(route.route)}
                href={route.route}
                setCollapsed={setCollapsed}
                collapsed={collapsed}
              />
            ))}
          </div>
          <div className="flex md:flex-col gap-3 items-center justify-center pt-16 pb-8 md:pt-10 md:pb-0">
            <UserDropdown collapsed={collapsed} />
            <SettingsDropdown collapsed={collapsed} />
          </div>
        </div>
      </div>
    </aside>
  );
}
