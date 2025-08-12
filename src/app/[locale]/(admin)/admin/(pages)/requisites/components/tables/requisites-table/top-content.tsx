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
import useRolesActions from '@/hooks/use-roles-actions';
import { capitalize } from '@/utils/utils';

import { IRequisitesTableTopContent } from '../../../interfaces/requisites';
import CreateRequisiteForm from '../../forms/create-requisite-form';
import { useHandleTablesSearch } from '@/hooks/use-handle-tables-search';

export default function TopContent({
  visibleColumns,
  setVisibleColumns,
  items,
  rowsPerPage,
  columns,
  userRoles,
}: IRequisitesTableTopContent & { userRoles: string[] }) {
  const { canPerformAction } = useRolesActions();
  const t = useTranslations('Admin.RequisitesPage.topContent');

  const { handleSearch, searchParams, pathname, params, disclosure } =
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
            handleSearch('name', e.target.value);
          }}
          defaultValue={searchParams.get('search')?.toString()}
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
                {t('createRequisite')}
              </Button>
              <MyModal modalTitle={t('formTitle')} disclosure={disclosure}>
                <CreateRequisiteForm params={params} pathname={pathname} />
              </MyModal>
            </>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-default-400 text-small">
          {t('totalRequisites', { total: items.length })}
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
