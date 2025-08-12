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

import { IServicesTableTopContent } from '../../../interfaces/services';
import CreateServiceForm from '../../forms/create-service-form';

export default function TopContent({
  visibleColumns,
  setVisibleColumns,
  items,
  rowsPerPage,
  columns,
  groups,
  profiles,
  requisites,
  towers,
  floors,
  userRoles,
}: IServicesTableTopContent & { userRoles: string[] }) {
  const { canPerformAction } = useRolesActions();
  const t = useTranslations('Admin.ServicesPage.topContent');

  const { handleSearch, searchParams, pathname, params, disclosure } =
    useHandleTablesSearch();
  const { onRowsPerPageChange } = useChangeRowsPerPage();

  const [searchType, setSearchType] = useState('name');
  const filtersParams = {
    name: t('searchFilters.name'),
    code: t('searchFilters.code'),
    category: t('searchFilters.category'),
    costCenter: t('searchFilters.costCenter'),
  };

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
              selectionMode="single"
              onAction={(key) => setSearchType(key as string)}
            >
              <DropdownItem key="category">
                {t('searchFilters.category')}
              </DropdownItem>
              <DropdownItem key="name">{t('searchFilters.name')}</DropdownItem>
              <DropdownItem key="code">{t('searchFilters.code')}</DropdownItem>
              <DropdownItem key="costCenter">
                {t('searchFilters.costCenter')}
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
                <CreateServiceForm
                  groups={groups}
                  profiles={profiles}
                  requisites={requisites}
                  params={params}
                  pathname={pathname}
                  towers={towers}
                  floors={floors}
                />
              </MyModal>
            </>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-default-400 text-small">
          {t('totalServices', { total: items.length })}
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
