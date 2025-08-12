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

import useRequisitesTableColumns from '../../../hooks/use-requisites-table-columns';
import { IRequisitesTable } from '../../../interfaces/requisites';
import BottomContent from './bottom-content';
import DropdownActions from './dropdown-actions';
import TopContent from './top-content';

export default function RequisitesTable({
  requirements = [],
  totalRequirements,
  rowsPerPage,
  userRoles,
}: IRequisitesTable & { userRoles: string[] }) {
  const { columns, INITIAL_VISIBLE_COLUMNS } = useRequisitesTableColumns();
  type Requirement = (typeof requirements)[0];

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

  const pages = Math.ceil(totalRequirements / rowsPerPage);

  const renderCell = useCallback(
    (requirement: Requirement, columnKey: React.Key) => {
      const cellValue = requirement[columnKey as keyof Requirement];

      switch (columnKey) {
        case 'actions':
          return <DropdownActions requisite={requirement} />;
        default:
          return cellValue;
      }
    },
    []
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
          items={requirements}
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
      <TableBody items={requirements} emptyContent={'No requisites found'}>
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
