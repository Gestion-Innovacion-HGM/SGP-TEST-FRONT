'use client';

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  useDisclosure,
} from '@nextui-org/react';
import {
  IconDotsVertical,
  IconEdit,
  IconEye,
  IconTrash,
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';

import MyModal from '@/components/ui/my-modal';

import { ITowers } from '../../../interfaces/towers';
import DisableTowerForm from '../../forms/disable-tower-form';
import EditTowerForm from '../../forms/edit-tower-form';

export default function DropdownActions({ tower }: { tower: ITowers }) {
  const t = useTranslations('Admin.LocationsPage.TowersTable.actions');

  const pathname = usePathname();
  const params = new URLSearchParams();

  const editTowerDisclosure = useDisclosure();
  const disableTowerDisclosure = useDisclosure();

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
            key === 'edit' && editTowerDisclosure.onOpen();
            key === 'disable' && disableTowerDisclosure.onOpen();
          }}
        >
          <DropdownItem key="see" endContent={<IconEye size={20} />}>
            Details
          </DropdownItem>
          <DropdownItem key="edit" endContent={<IconEdit size={20} />}>
            Edit
          </DropdownItem>
          <DropdownItem key="disable" endContent={<IconTrash size={20} />}>
            Disable
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
      <MyModal modalTitle={t('edit.title')} disclosure={editTowerDisclosure}>
        <EditTowerForm tower={tower} pathname={pathname} params={params} />
      </MyModal>
      <MyModal
        modalTitle={t('disable.title')}
        disclosure={disableTowerDisclosure}
      >
        <DisableTowerForm
          towerId={tower.id}
          pathname={pathname}
          params={params}
        />
      </MyModal>
    </div>
  );
}
