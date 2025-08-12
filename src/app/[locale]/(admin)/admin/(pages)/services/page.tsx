import { Suspense } from 'react';

import { getTranslations } from 'next-intl/server';

import TableSkeleton from '@/components/ui/table-skeleton';
import { getUserSession } from '@/utils/user-session';
import { parseSearchParams } from '@/utils/utils';

import { getGroups } from '../groups/api';
import { getFloors } from '../locations/floors/api';
import { getTowers } from '../locations/towers/api';
import { getProfiles } from '../profiles/api';
import { getRequisites } from '../requisites/api';
import { getServices } from './api';
import ServicesTable from './components/tables/services-table/services-table';

export default async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const session = await getUserSession();

  const t = await getTranslations('Admin.ServicesPage');

  const search = parseSearchParams(searchParams, [
    'name',
    'category',
    'code',
    'costCenter',
    'group',
    'floor',
  ]);

  const { group } = parseSearchParams(searchParams, ['group']);
  const { requisite } = parseSearchParams(searchParams, ['requisite']);
  const { profile } = parseSearchParams(searchParams, ['profile']);
  const { tower } = parseSearchParams(searchParams, ['tower']);
  const { floor } = parseSearchParams(searchParams, ['floor']);

  const page = searchParams.page ? Number(searchParams.page) : 1;
  const rowsPerPage = searchParams.rowsperpage
    ? Number(searchParams.rowsperpage)
    : 10;

  const [services, groups, requisites, profiles, towers, floors] =
    await Promise.all([
      getServices(page, rowsPerPage, search),
      getGroups(undefined, -1, {
        name: group,
      }),
      getRequisites(undefined, -1, {
        name: requisite,
      }),
      getProfiles(undefined, -1, {
        name: profile,
      }),
      getTowers(undefined, -1, {
        name: tower,
      }),
      getFloors(undefined, -1, {
        name: floor,
      }),
    ]);

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-3xl font-bold">{t('title')}</h2>
      <Suspense fallback={<TableSkeleton />}>
        <ServicesTable
          services={services?.items ?? []}
          totalServices={services?.count ?? 0}
          groups={groups?.items ?? []}
          requisites={requisites?.items ?? []}
          profiles={profiles?.items ?? []}
          towers={towers?.items ?? []}
          floors={floors?.items ?? []}
          rowsPerPage={rowsPerPage}
          userRoles={session?.roles ?? []}
        />
      </Suspense>
    </div>
  );
}
