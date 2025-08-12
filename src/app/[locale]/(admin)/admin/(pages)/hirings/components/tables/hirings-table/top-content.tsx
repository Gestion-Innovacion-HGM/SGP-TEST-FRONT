'use client';

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Input,
} from '@nextui-org/react';
import { IconChevronDown, IconSearch } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import MyModal from '@/components/ui/my-modal';
import useChangeRowsPerPage from '@/hooks/use-change-rows-per-page';
import { useHandleTablesSearch } from '@/hooks/use-handle-tables-search';
import useRolesActions from '@/hooks/use-roles-actions';
import { capitalize } from '@/utils/utils';

import { IHiringsTableTopContent } from '../../../interfaces/hirings';
import CreateHiringForm from '../../forms/create-hiring-form';

export default function TopContent({
  columns,
  visibleColumns,
  setVisibleColumns,
  items,
  rowsPerPage,
  requisites,
  userRoles,
}: IHiringsTableTopContent & { userRoles: string[] }) {
  const { canPerformAction } = useRolesActions();
  const t = useTranslations('Admin.HiringsPage.topContent');

  const { handleSearch, searchParams, params, pathname, disclosure } =
    useHandleTablesSearch();
  const { onRowsPerPageChange } = useChangeRowsPerPage();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex max-sm:flex-col justify-between gap-3 items-end">
        <Input
          className="w-full sm:max-w-[44%]"
          placeholder={t('search')}
          startContent={<IconSearch size={20} />}
          onChange={(e) => {
            handleSearch('type', e.target.value);
          }}
          defaultValue={searchParams.get('type')?.toString()}
        />
        <div className="flex gap-3 w-full justify-end">
          <Dropdown>
            <DropdownTrigger className="flex max-sm:w-full">
              <Button
                endContent={<IconChevronDown className="text-small" />}
                variant="flat"
              >
                {t('columnsFilter')}
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              disallowEmptySelection
              aria-label="Table Columns"
              closeOnSelect={false}
              selectedKeys={visibleColumns}
              selectionMode="multiple"
              onSelectionChange={setVisibleColumns as any}
            >
              {columns.map((column) => (
                <DropdownItem key={column.key} className="capitalize">
                  {capitalize(column.label)}
                </DropdownItem>
              ))}
            </DropdownMenu>
          </Dropdown>
          {canPerformAction({
            roles: userRoles,
            action: 'create',
          }) && (
            <>
              <Button
                color="primary"
                variant="solid"
                onPress={disclosure.onOpen}
                className="max-sm:w-full"
              >
                {t('formTitle')}
              </Button>
              <MyModal modalTitle={t('formTitle')} disclosure={disclosure}>
                <CreateHiringForm
                  requisites={requisites}
                  pathname={pathname}
                  params={params}
                />
              </MyModal>
            </>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-default-400 text-small">
          {t('totalHirings', { total: items.length })}
        </span>
        <label className="flex items-center text-default-400 text-small">
          {t('rowsPerPage')}
          <select
            className="bg-transparent outline-none text-default-400 text-small"
            onChange={onRowsPerPageChange}
            defaultValue={rowsPerPage}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
          </select>
        </label>
      </div>
    </div>
  );
}
