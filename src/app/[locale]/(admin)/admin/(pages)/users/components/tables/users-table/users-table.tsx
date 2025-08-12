'use client';

import { ReactNode, useCallback, useMemo, useState } from 'react';

import {
  Chip,
  SortDescriptor,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from '@nextui-org/react';
import { useRouter } from 'next/navigation';

import useUsersTableColumns from '../../../hooks/use-users-table-columns';
import { IUserTable } from '../../../interfaces/users';
import BottomContent from './bottom-content';
import DropdownActions from './dropdown-actions';
import TopContent from './top-content';

export default function UsersTable({
  users = [],
  totalUsers,
  rowsPerPage,
  hirings,
  groups,
  departments,
  municipalities,
  sessionRoles,
}: IUserTable & {
  sessionRoles: string[];
}) {
  const { push } = useRouter();
  const { columns, INITIAL_VISIBLE_COLUMNS } = useUsersTableColumns();
  type User = (typeof users)[0];

  const [visibleColumns, setVisibleColumns] = useState(
    new Set(INITIAL_VISIBLE_COLUMNS)
  );
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });

  const headerColumns = useMemo(() => {
    if (visibleColumns.has('all')) return columns;

    return columns.filter((column) =>
      Array.from(visibleColumns).includes(column.key)
    );
  }, [visibleColumns]);

  const pages = Math.ceil(totalUsers / rowsPerPage);

  const renderCell = useCallback(
    (user: User, columnKey: React.Key) => {
      const cellValue = user[columnKey as keyof User];

      switch (columnKey) {
        case 'actions':
          return (
            <DropdownActions
              user={user}
              sessionRoles={sessionRoles}
              departments={departments}
              municipalities={municipalities}
            />
          );
        case 'idDocument':
          return `${user?.idDocument?.type} - ${user?.idDocument?.number}`;
        case 'militaryCard':
          return `${user?.militaryCard?.class} - ${user?.militaryCard?.number}`;
        case 'roles':
          return (
            <div className="flex flex-wrap gap-2">
              {user?.roles.map((role, i) => (
                <Chip
                  key={i}
                  color="primary"
                  className="w-fit text-xs h-5"
                  size="sm"
                >
                  {role}
                </Chip>
              ))}
            </div>
          );
        default:
          return cellValue as ReactNode;
      }
    },
    [departments, municipalities, sessionRoles]
  );

  return (
    <Table
      classNames={{
        wrapper: 'max-h-[382px]',
      }}
      topContent={
        <TopContent
          columns={columns}
          visibleColumns={visibleColumns}
          setVisibleColumns={setVisibleColumns}
          items={users}
          rowsPerPage={rowsPerPage}
          hirings={hirings}
          groups={groups}
          departments={departments}
          municipalities={municipalities}
          sessionRoles={sessionRoles}
        />
      }
      topContentPlacement="outside"
      bottomContent={<BottomContent pages={pages} />}
      bottomContentPlacement="outside"
      sortDescriptor={sortDescriptor}
      onSortChange={setSortDescriptor}
      selectionMode="single"
      selectionBehavior="toggle"
      onRowAction={(key) => push(`/admin/users/${key}`)}
      isHeaderSticky
    >
      <TableHeader columns={headerColumns}>
        {(column) => (
          <TableColumn
            key={column.key}
            align={column.key === 'actions' ? 'center' : 'start'}
          >
            {column.label}
          </TableColumn>
        )}
      </TableHeader>
      <TableBody items={users} emptyContent={'No users found'}>
        {(item) => (
          <TableRow key={item.key}>
            {(columnKey) => (
              <TableCell>{renderCell(item, columnKey)}</TableCell>
            )}
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
}
