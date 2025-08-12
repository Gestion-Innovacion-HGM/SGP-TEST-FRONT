'use client';

import { ReactNode, useCallback, useMemo, useState } from 'react';

import {
  SortDescriptor,
  Table,
  TableBody,
  TableCell,
  TableColumn,
  TableHeader,
  TableRow,
} from '@nextui-org/react';

import { IServicesTable } from '@/app/[locale]/(admin)/admin/(pages)/services/interfaces/services';

import useServicesTableColumns from '../../../hooks/use-services-table-columns';
import BottomContent from './bottom-content';
import DropdownActions from './dropdown-actions';
import TopContent from './top-content';

export default function ServicesTable({
  services = [],
  totalServices,
  rowsPerPage,
  groups,
  requisites,
  profiles,
  towers,
  floors,
  userRoles,
}: IServicesTable & {
  userRoles: string[];
}) {
  const { columns, INITIAL_VISIBLE_COLUMNS } = useServicesTableColumns();
  type Service = (typeof services)[0];

  const [visibleColumns, setVisibleColumns] = useState(
    new Set(INITIAL_VISIBLE_COLUMNS)
  );
  const [sortDescriptor, setSortDescriptor] = useState<SortDescriptor>({
    column: 'name',
    direction: 'ascending',
  });

  const headerColumns = useMemo(() => {
    if (visibleColumns.has('all')) return columns;

    return columns.filter((column: { key: string }) =>
      Array.from(visibleColumns).includes(column.key)
    );
  }, [visibleColumns]);

  const pages = Math.ceil(totalServices / rowsPerPage);

  const renderCell = useCallback((service: Service, columnKey: React.Key) => {
    const cellValue = service[columnKey as keyof Service];

    switch (columnKey) {
      case 'actions':
        return (
          <DropdownActions
            service={service}
            floors={floors}
            groups={groups}
            profiles={profiles}
            requisites={requisites}
            towers={towers}
          />
        );
      case 'group':
        return service.group && service.group.name;
      case 'profiles':
        return service.profiles
          .map((profile) => {
            const profileFound = profiles.find((p) => p.id === profile.id);
            return profileFound ? profileFound.name : profile.id;
          })
          .join(', ');
      case 'locations':
        return service.locations?.map((location) => {
          return `${location.tower} - ${location.floor}`;
        });
      case 'requisites':
        return service.requisites
          .map((requisite) => {
            const requisiteFound = requisites.find(
              (r) => r.id === requisite.id
            );
            return requisiteFound ? requisiteFound.name : requisite.id;
          })
          .join(', ');
      default:
        return cellValue as ReactNode;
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
          items={services}
          rowsPerPage={rowsPerPage}
          groups={groups}
          requisites={requisites}
          profiles={profiles}
          towers={towers}
          floors={floors}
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
        {(column: { key: string; label: string }) => (
          <TableColumn
            key={column.key}
            align={column.key === 'actions' ? 'center' : 'start'}
          >
            {column.label}
          </TableColumn>
        )}
      </TableHeader>
      <TableBody items={services} emptyContent={'No services found'}>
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
