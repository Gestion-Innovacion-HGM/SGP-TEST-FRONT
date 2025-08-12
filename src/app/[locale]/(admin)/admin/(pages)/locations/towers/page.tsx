import { Suspense } from 'react';

import TableSkeleton from '@/components/ui/table-skeleton';
import { getUserSession } from '@/utils/user-session';
import { parseSearchParams } from '@/utils/utils';

import { getTowers } from './api';
import TowersTable from './components/tables/towers-table/towers-table';

export default async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const session = await getUserSession();

  const { name } = parseSearchParams(searchParams, ['name']);

  const page = searchParams.page ? parseInt(searchParams.page as string) : 1;
  const rowsPerPage = searchParams.rowsperpage
    ? parseInt(searchParams.rowsperpage as string)
    : 10;

  const towers = await getTowers(page, rowsPerPage, { name: name });

  return (
    <Suspense fallback={<TableSkeleton />}>
      <TowersTable
        towers={towers?.items ?? []}
        totalTowers={towers?.count ?? 0}
        rowsPerPage={rowsPerPage}
        userRoles={session?.roles ?? []}
      />
    </Suspense>
  );
}
