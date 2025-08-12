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

import { IProfilesTable } from '@/app/[locale]/(admin)/admin/(pages)/profiles/interfaces/profiles';

import useProfilesTableColumns from '../../../hooks/use-profiles-table-columns';
import BottomContent from './bottom-content';
import DropdownActions from './dropdown-actions';
import TopContent from './top-content';

export default function ProfilesTable({
  profiles = [],
  requisites = [],
  totalProfiles,
  rowsPerPage,
  userRoles,
}: IProfilesTable & {
  userRoles: string[];
}) {
  const { columns, INITIAL_VISIBLE_COLUMNS } = useProfilesTableColumns();
  type Profile = (typeof profiles)[0];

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

  const pages = Math.ceil(totalProfiles / rowsPerPage);

  const renderCell = useCallback((profile: Profile, columnKey: React.Key) => {
    const cellValue = profile[columnKey as keyof Profile];

    switch (columnKey) {
      case 'actions':
        return <DropdownActions profile={profile} requisites={requisites} />;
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
          items={profiles}
          rowsPerPage={rowsPerPage}
          requisites={requisites}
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
      <TableBody items={profiles} emptyContent={'No profiles found'}>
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
