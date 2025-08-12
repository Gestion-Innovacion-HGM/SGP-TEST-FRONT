'use client';

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  useDisclosure,
} from '@nextui-org/react';
import { IconDotsVertical, IconEdit, IconTrash } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

import MyModal from '@/components/ui/my-modal';

import { IFloors } from '../../../interfaces/floors';
import DisableFloorForm from '../../forms/disable-floor-form';
import EditFloorForm from '../../forms/edit-floor-form';

export default function DropdownActions({ floor }: { floor: IFloors }) {
  const t = useTranslations('Admin.LocationsPage.FloorsTable.actions');

  const pathname = usePathname();
  const params = new URLSearchParams();

  const editFloorDisclosure = useDisclosure();
  const disableFloorDisclosure = useDisclosure();

  return (
    <div className="relative flex justify-end items-center gap-2">
      <Dropdown>
        <DropdownTrigger>
          <Button isIconOnly size="sm" variant="light">
            <IconDotsVertical className="text-default-300" />
          </Button>
        </DropdownTrigger>
        <DropdownMenu
          onAction={(key) => {
            key === 'edit' && editFloorDisclosure.onOpen();
            key === 'disable' && disableFloorDisclosure.onOpen();
          }}
        >
          <DropdownItem key="edit" endContent={<IconEdit size={20} />}>
            {t('edit.action')}
          </DropdownItem>
          <DropdownItem key="disable" endContent={<IconTrash size={20} />}>
            {t('disable.action')}
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
      <MyModal modalTitle={t('edit.title')} disclosure={editFloorDisclosure}>
        <EditFloorForm floor={floor} pathname={pathname} params={params} />
      </MyModal>
      <MyModal
        modalTitle={t('disable.title')}
        disclosure={disableFloorDisclosure}
      >
        <DisableFloorForm
          floorId={floor.id}
          pathname={pathname}
          params={params}
        />
      </MyModal>
    </div>
  );
}
