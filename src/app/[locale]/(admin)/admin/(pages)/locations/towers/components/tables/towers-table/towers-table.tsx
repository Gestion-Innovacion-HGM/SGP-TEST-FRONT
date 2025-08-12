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

import useTowersTableColumns from '../../../hooks/use-towers-table-columns';
import { ITowersTable } from '../../../interfaces/towers';
import BottomContent from './bottom-content';
import DropdownActions from './dropdown-actions';
import TopContent from './top-content';

export default function TowersTable({
  towers = [],
  totalTowers,
  rowsPerPage,
  userRoles,
}: ITowersTable & {
  userRoles: string[];
}) {
  const { columns, INITIAL_VISIBLE_COLUMNS } = useTowersTableColumns();
  type Tower = (typeof towers)[0];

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

  const pages = Math.ceil(totalTowers / rowsPerPage);

  const renderCell = useCallback((tower: Tower, columnKey: React.Key) => {
    const cellValue = tower[columnKey as keyof Tower];

    switch (columnKey) {
      case 'actions':
        return <DropdownActions tower={tower} />;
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
          items={towers}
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
      <TableBody items={towers} emptyContent={'No towers found'}>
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
