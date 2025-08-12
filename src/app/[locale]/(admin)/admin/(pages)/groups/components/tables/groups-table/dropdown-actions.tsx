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

import { IGroups } from '@/app/[locale]/(admin)/admin/(pages)/groups/interfaces/groups';
import MyModal from '@/components/ui/my-modal';

import DisableGroupForm from '../../forms/disable-group-form';
import EditGroupForm from '../../forms/edit-group-form';

export default function DropdownActions({ group }: { group: IGroups }) {
  const t = useTranslations('Admin.GroupsPage.actions');

  const pathname = usePathname();
  const params = new URLSearchParams();

  const editGroupDisclosure = useDisclosure();
  const disableGroupDisclosure = useDisclosure();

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
            key === 'edit' && editGroupDisclosure.onOpen();
            key === 'disable' && disableGroupDisclosure.onOpen();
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
      <MyModal modalTitle={t('edit.title')} disclosure={editGroupDisclosure}>
        <EditGroupForm group={group} pathname={pathname} params={params} />
      </MyModal>
      <MyModal
        modalTitle={t('disable.title')}
        disclosure={disableGroupDisclosure}
      >
        <DisableGroupForm
          groupId={group.id}
          pathname={pathname}
          params={params}
        />
      </MyModal>
    </div>
  );
}
