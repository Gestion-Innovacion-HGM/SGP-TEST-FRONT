import { Button } from '@nextui-org/react';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

import DataConsentModal from '@/components/ui/data-consent-modal';
import useRoutes from '@/hooks/use-routes';
import { getUserProfile, getUserSession } from '@/utils/user-session';

export default async function Page() {
  const session = await getUserSession();
  const userProfile = await getUserProfile(session?.sub ?? '');

  const t = await getTranslations('Admin');
  const r = await getTranslations('Routes.admin');
  const { adminRoutes } = useRoutes();

  return (
    <>
      <DataConsentModal />
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-2">
          <h3 className="text-2xl font-semibold">
            {userProfile.items
              ? userProfile?.items[0]?.firstName +
                ' ' +
                userProfile?.items[0]?.surname
              : null}
          </h3>
          <h2 className="text-3xl font-bold">{t('title')}</h2>
        </div>
        <p className="text-xl">{t('description')}</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 justify-items-center place-content-center">
          {adminRoutes.map((route, index) => (
            <Button
              key={index}
              href={route.route}
              className="w-full flex max-lg:flex-col gap-5 p-10 h-60 text-xl font-semibold"
              color="primary"
              as={Link}
            >
              <route.icon size={40} />
              {r(route.name.toLowerCase())}
            </Button>
          ))}
        </div>
      </div>
    </>
  );
}
