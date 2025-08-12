'use client';

import { useState } from 'react';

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

import { IUsersTableTopContent } from '../../../interfaces/users';
import CreateUserForm from '../../forms/create-user-form/create-user-form';

export default function TopContent({
  visibleColumns,
  setVisibleColumns,
  items,
  rowsPerPage,
  columns,
  hirings,
  groups,
  departments,
  municipalities,
  sessionRoles,
}: IUsersTableTopContent & {
  sessionRoles: string[];
}) {
  const { canPerformAction } = useRolesActions();

  const t = useTranslations('Admin.UsersPage.topContent');

  const [searchType, setSearchType] = useState('fullName');
  const filtersParams = {
    fullName: t('searchFilters.fullName'),
    firstName: t('searchFilters.firstName'),
    secondName: t('searchFilters.secondName'),
    surname: t('searchFilters.lastName'),
    secondSurname: t('searchFilters.secondLastName'),
    email: t('searchFilters.email'),
    idNumber: t('searchFilters.identification'),
  };

  const { handleSearch, searchParams, pathname, params, disclosure } =
    useHandleTablesSearch();
  const { onRowsPerPageChange } = useChangeRowsPerPage();

  return (
    <div className="flex flex-col gap-4">
      <div className="flex max-sm:flex-col justify-between gap-3 items-end">
        <div className="flex max-sm:flex-col w-full gap-2">
          <Dropdown>
            <DropdownTrigger>
              <Button
                endContent={<IconChevronDown className="text-small" />}
                variant="flat"
              >
                {`${t('searchFilters.label')} ${
                  filtersParams[searchType as keyof typeof filtersParams] || ''
                }`}
              </Button>
            </DropdownTrigger>
            <DropdownMenu
              aria-label="Search Type"
              selectionMode="single"
              onAction={(key) => setSearchType(key as string)}
            >
              <DropdownItem key="firstName">
                {t('searchFilters.firstName')}
              </DropdownItem>
              <DropdownItem key="secondName">
                {t('searchFilters.secondName')}
              </DropdownItem>
              <DropdownItem key="surname">
                {t('searchFilters.lastName')}
              </DropdownItem>
              <DropdownItem key="secondSurname">
                {t('searchFilters.secondLastName')}
              </DropdownItem>
              <DropdownItem key="fullName">
                {t('searchFilters.fullName')}
              </DropdownItem>
              <DropdownItem key="email">
                {t('searchFilters.email')}
              </DropdownItem>
              <DropdownItem key="idNumber">
                {t('searchFilters.identification')}
              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
          <Input
            className="w-full sm:max-w-[44%]"
            placeholder={t('search')}
            startContent={<IconSearch size={20} />}
            onChange={(e) => {
              handleSearch(searchType, e.target.value);
            }}
            defaultValue={searchParams.get(searchType)?.toString()}
          />
        </div>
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
            roles: sessionRoles,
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
                <CreateUserForm
                  hirings={hirings}
                  groups={groups}
                  departments={departments}
                  municipalities={municipalities}
                  params={params}
                  pathname={pathname}
                  sessionRoles={sessionRoles}
                />
              </MyModal>
            </>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-default-400 text-small">
          {t('totalUsers', { total: items.length })}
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
