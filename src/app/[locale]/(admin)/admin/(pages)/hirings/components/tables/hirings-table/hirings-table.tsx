'use client';

import React, { useCallback, useMemo, useState } from 'react';

import {
  SortDescriptor,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from '@nextui-org/react';

import { IHiringsTable } from '@/app/[locale]/(admin)/admin/(pages)/hirings/interfaces/hirings';

import useHiringsTableColumns from '../../../hooks/use-hirings-table-columns';
import BottomContent from './bottom-content';
import DropdownActions from './dropdown-actions';
import TopContent from './top-content';

export default function HiringsTable({
  hirings = [],
  requisites = [],
  totalHirings,
  rowsPerPage,
  userRoles,
}: IHiringsTable & {
  userRoles: string[];
}) {
  const { columns, INITIAL_VISIBLE_COLUMNS } = useHiringsTableColumns();
  type Hiring = (typeof hirings)[0];

  const [visibleColumns, setVisibleColumns] = useState(
    new Set(INITIAL_VISIBLE_COLUMNS)
  );
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'type',
    direction: 'ascending',
  });

  const headerColumns = useMemo(() => {
    if (visibleColumns.has('all')) return columns;

    return columns.filter((column) =>
      Array.from(visibleColumns).includes(column.key)
    );
  }, [visibleColumns]);

  const pages = Math.ceil(totalHirings / rowsPerPage);

  const renderCell = useCallback((hiring: Hiring, columnKey: React.Key) => {
    const cellValue = hiring[columnKey as keyof Hiring];

    switch (columnKey) {
      case 'actions':
        return <DropdownActions hiring={hiring} requisites={requisites} />;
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
          items={hirings}
          requisites={requisites}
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
      <TableBody items={hirings} emptyContent={'No hirings found'}>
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
