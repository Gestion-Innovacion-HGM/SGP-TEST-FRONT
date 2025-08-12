import { Suspense } from 'react';

import { getTranslations } from 'next-intl/server';

import { getProfiles } from '@/app/[locale]/(admin)/admin/(pages)/profiles/api';
import ProfilesTable from '@/app/[locale]/(admin)/admin/(pages)/profiles/components/tables/profiles-table/profiles-table';
import TableSkeleton from '@/components/ui/table-skeleton';
import { getUserSession } from '@/utils/user-session';
import { parseSearchParams } from '@/utils/utils';

import { getRequisites } from '../requisites/api';

export default async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const session = await getUserSession();

  const t = await getTranslations('Admin.ProfilesPage');

  const { name } = parseSearchParams(searchParams, ['name']);
  const { requisite } = parseSearchParams(searchParams, ['requisite']);

  const page = searchParams.page ? parseInt(searchParams.page as string) : 1;
  const rowsPerPage = searchParams.rowsperpage
    ? parseInt(searchParams.rowsperpage as string)
    : 10;

  const [profiles, requisites] = await Promise.all([
    getProfiles(page, rowsPerPage, { name: name }),
    getRequisites(undefined, -1, { name: requisite }),
  ]);

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-3xl font-bold">{t('title')}</h2>
      <Suspense fallback={<TableSkeleton />}>
        <ProfilesTable
          profiles={profiles?.items ?? []}
          totalProfiles={profiles?.count ?? 0}
          requisites={requisites?.items ?? []}
          rowsPerPage={rowsPerPage}
          userRoles={session?.roles ?? []}
        />
      </Suspense>
    </div>
  );
}
