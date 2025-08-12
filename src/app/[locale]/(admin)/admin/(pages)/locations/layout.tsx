import { getTranslations } from 'next-intl/server';

import TabsLayout from './components/tabs/tabs-layout';

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations('Admin.LocationsPage');

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-3xl font-bold">{t('title')}</h2>
      <TabsLayout />
      {children}
    </div>
  );
}
