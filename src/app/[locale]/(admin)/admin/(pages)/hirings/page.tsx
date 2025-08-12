import { Suspense } from 'react';

import { getTranslations } from 'next-intl/server';

import { getHirings } from '@/app/[locale]/(admin)/admin/(pages)/hirings/api';
import TableSkeleton from '@/components/ui/table-skeleton';
import { getUserSession } from '@/utils/user-session';
import { parseSearchParams } from '@/utils/utils';

import { getRequisites } from '../requisites/api';
import HiringsTable from './components/tables/hirings-table/hirings-table';

export default async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const session = await getUserSession();

  const t = await getTranslations('Admin.HiringsPage');

  const { type } = parseSearchParams(searchParams, ['type']);
  const { requisite } = parseSearchParams(searchParams, ['requisite']);

  const page = searchParams.page ? parseInt(searchParams.page as string) : 1;
  const rowsPerPage = searchParams.rowsperpage
    ? parseInt(searchParams.rowsperpage as string)
    : 10;

  const [hirings, requisites] = await Promise.all([
    getHirings(page, rowsPerPage, { type: type }),
    getRequisites(undefined, -1, { name: requisite }),
  ]);

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-3xl font-bold">{t('title')}</h2>
      <Suspense fallback={<TableSkeleton />}>
        <HiringsTable
          hirings={hirings?.items ?? []}
          requisites={requisites?.items ?? []}
          totalHirings={hirings?.count ?? 0}
          rowsPerPage={rowsPerPage}
          userRoles={session?.roles ?? []}
        />
      </Suspense>
    </div>
  );
}
