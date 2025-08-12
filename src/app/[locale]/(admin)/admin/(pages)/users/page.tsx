import { Suspense } from 'react';

import { getTranslations } from 'next-intl/server';

import TableSkeleton from '@/components/ui/table-skeleton';
import { getUserSession } from '@/utils/user-session';
import { parseSearchParams } from '@/utils/utils';

import { getGroups } from '../groups/api';
import { getHirings } from '../hirings/api';
import { getDepartments, getMunicipalities, getUsers } from './api';
import UsersTable from './components/tables/users-table/users-table';

export default async function Page({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const session = await getUserSession();

  const t = await getTranslations('Admin.UsersPage');

  const search = parseSearchParams(searchParams, [
    'firstName',
    'secondName',
    'surname',
    'secondSurname',
    'fullName',
    'email',
    'idNumber',
  ]);

  const { hiring } = parseSearchParams(searchParams, ['hiring']);
  const { group } = parseSearchParams(searchParams, ['group']);

  const department = searchParams.department
    ? (searchParams.department as string)
    : '';

  const page = searchParams.page ? parseInt(searchParams.page as string) : 1;
  const rowsPerPage = searchParams.rowsperpage
    ? parseInt(searchParams.rowsperpage as string)
    : 10;

  const [users, hirings, groups, departments, municipalities] =
    await Promise.all([
      getUsers(page, rowsPerPage, search),
      getHirings(undefined, -1, {
        type: hiring,
      }),
      getGroups(undefined, -1, {
        name: group,
      }),
      getDepartments(),
      getMunicipalities(department),
    ]);

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-3xl font-bold">{t('title')}</h2>
      <Suspense fallback={<TableSkeleton />}>
        <UsersTable
          users={users?.items ?? []}
          totalUsers={users?.count ?? 0}
          hirings={hirings?.items ?? []}
          groups={groups?.items ?? []}
          departments={departments ?? []}
          municipalities={municipalities}
          rowsPerPage={rowsPerPage}
          sessionRoles={session?.roles ?? []}
        />
      </Suspense>
    </div>
  );
}
