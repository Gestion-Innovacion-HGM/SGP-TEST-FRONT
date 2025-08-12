'use client';

import SideBar from '@/components/ui/side-bar';
import useRoutes from '@/hooks/use-routes';

export default function AdminSidebar() {
  const { adminRoutes } = useRoutes();

  return <SideBar routes={adminRoutes} />;
}
