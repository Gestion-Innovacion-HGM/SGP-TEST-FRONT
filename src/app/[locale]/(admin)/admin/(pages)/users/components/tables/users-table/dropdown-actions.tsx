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

import EditUserForm from '@/app/[locale]/(admin)/admin/(pages)/users/components/forms/edit-user-form';
import { IUsers } from '@/app/[locale]/(admin)/admin/(pages)/users/interfaces/users';
import MyModal from '@/components/ui/my-modal';

import DetailsUserForm from '../../forms/details-user-form';
import DisableUserForm from '../../forms/disable-user-form';

export default function DropdownActions({
  user,
  sessionRoles,
  departments,
  municipalities,
}: {
  user: IUsers;
  sessionRoles: string[];
  departments: string[];
  municipalities: string[];
}) {
  const pathname = usePathname();
  const params = new URLSearchParams();
  const t = useTranslations('Admin.UsersPage');

  const detailsUserDisclosure = useDisclosure();
  const disableUserDisclosure = useDisclosure();
  const editUserDisclosure = useDisclosure();

  return (
    <div className="relative flex justify-end items-center gap-2">
      <Dropdown>
        <DropdownTrigger>
          <Button isIconOnly size="sm" variant="light">
            <IconDotsVertical className="text-default-300" />
          </Button>
        </DropdownTrigger>
        <DropdownMenu
          onAction={async (key) => {
            key === 'see' && detailsUserDisclosure.onOpen();
            key === 'edit' && editUserDisclosure.onOpen();
            key === 'disable' && disableUserDisclosure.onOpen();
          }}
        >
          <DropdownItem key="see" endContent={<IconEye size={20} />}>
            {t('actions.details.action')}
          </DropdownItem>
          <DropdownItem key="edit" endContent={<IconEdit size={20} />}>
            {t('editForm.action')}
          </DropdownItem>
          <DropdownItem key="disable" endContent={<IconTrash size={20} />}>
            {t('actions.disable.action')}
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
      <MyModal
        modalTitle={t('actions.details.title')}
        disclosure={detailsUserDisclosure}
      >
        <DetailsUserForm user={user} />
      </MyModal>
      <MyModal
        modalTitle={t('actions.disable.title')}
        disclosure={disableUserDisclosure}
      >
        <DisableUserForm userId={user.id} pathname={pathname} params={params} />
      </MyModal>
      <MyModal modalTitle={t('editForm.title')} disclosure={editUserDisclosure}>
        <EditUserForm
          user={user}
          sessionRoles={sessionRoles}
          departments={departments}
          municipalities={municipalities}
        />
      </MyModal>
    </div>
  );
}
