'use client';

import { Tab, Tabs } from '@nextui-org/react';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function TabsLayout() {
  const pathname = usePathname();
  const t = useTranslations('Admin.LocationsPage.tabs');
  const locale = useLocale();

  return (
    <Tabs color="primary" selectedKey={pathname}>
      <Tab
        title={t('towers')}
        key={
          locale === 'es'
            ? '/admin/locations/towers'
            : `/${locale}/admin/locations/towers`
        }
        href={`/admin/locations/towers`}
        as={Link}
      />
      <Tab
        title={t('floors')}
        key={
          locale === 'es'
            ? '/admin/locations/floors'
            : `/${locale}/admin/locations/floors`
        }
        href={`/admin/locations/floors`}
        as={Link}
      />
    </Tabs>
  );
}
