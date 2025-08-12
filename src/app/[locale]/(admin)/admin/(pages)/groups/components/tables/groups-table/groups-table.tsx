'use client';

import { useCallback, useMemo, useState } from 'react';

import {
  SortDescriptor,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from '@nextui-org/react';

import useGroupsTablecolumns from '@/app/[locale]/(admin)/admin/(pages)/groups/hooks/use-groups-table-columns';
import { IGroupsTable } from '@/app/[locale]/(admin)/admin/(pages)/groups/interfaces/groups';

import BottomContent from './bottom-content';
import DropdownActions from './dropdown-actions';
import TopContent from './top-content';

export default function GroupsTable({
  groups = [],
  totalGroups,
  rowsPerPage,
  userRoles,
}: IGroupsTable & { userRoles: string[] }) {
  const { columns, INITIAL_VISIBLE_COLUMNS } = useGroupsTablecolumns();
  type Group = (typeof groups)[0];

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

  const pages = Math.ceil(totalGroups / rowsPerPage);

  const renderCell = useCallback((group: Group, columnKey: React.Key) => {
    const cellValue = group[columnKey as keyof Group];

    switch (columnKey) {
      case 'actions':
        return <DropdownActions group={group} />;
      default:
        return cellValue;
    }
  }, []);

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
          items={groups}
          rowsPerPage={rowsPerPage}
          userRoles={userRoles}
        />
      }
      topContentPlacement="outside"
      bottomContent={<BottomContent pages={pages} />}
      bottomContentPlacement="outside"
      sortDescriptor={sortDescriptor}
      onSortChange={setSortDescriptor}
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
      <TableBody items={groups} emptyContent={'No groups found'}>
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
