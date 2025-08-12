import { Suspense } from 'react';

import { getTranslations } from 'next-intl/server';

import TableSkeleton from '@/components/ui/table-skeleton';
import { getUserSession } from '@/utils/user-session';
import { parseSearchParams } from '@/utils/utils';

import { getRequisites } from './api';
import RequisitesTable from './components/tables/requisites-table/requisites-table';

export default async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const session = await getUserSession();

  const t = await getTranslations('Admin.RequisitesPage');

  const { name } = parseSearchParams(searchParams, ['name']);

  const page = searchParams.page ? parseInt(searchParams.page as string) : 1;
  const rowsPerPage = searchParams.rowsperpage
    ? parseInt(searchParams.rowsperpage as string)
    : 10;

  const requisites = await getRequisites(page, rowsPerPage, {
    name: name,
  });

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-3xl font-bold">{t('title')}</h2>
      <Suspense fallback={<TableSkeleton />}>
        <RequisitesTable
          requirements={requisites?.items ?? []}
          totalRequirements={requisites?.count ?? 0}
          rowsPerPage={rowsPerPage}
          userRoles={session?.roles ?? []}
        />
      </Suspense>
    </div>
  );
}
