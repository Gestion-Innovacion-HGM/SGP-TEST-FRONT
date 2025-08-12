'use client';

import { useCallback, useMemo, useState } from 'react';

import {
  Selection,
  SortDescriptor,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from '@nextui-org/react';

import useFloorsTableColumns from '../../../hooks/use-floors-table-columns';
import { IFloorsTable } from '../../../interfaces/floors';
import BottomContent from './bottom-content';
import DropdownActions from './dropdown-actions';
import TopContent from './top-content';

export default function FloorsTable({
  floors = [],
  totalFloors,
  rowsPerPage,
  userRoles,
}: IFloorsTable & { userRoles: string[] }) {
  const { columns, INITIAL_VISIBLE_COLUMNS } = useFloorsTableColumns();
  type Floor = (typeof floors)[0];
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

  const pages = Math.ceil(totalFloors / rowsPerPage);

  const renderCell = useCallback((floor: Floor, columnKey: React.Key) => {
    const cellValue = floor[columnKey as keyof Floor];

    switch (columnKey) {
      case 'actions':
        return <DropdownActions floor={floor} />;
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
          items={floors}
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
      <TableBody items={floors} emptyContent={'No floors found'}>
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
