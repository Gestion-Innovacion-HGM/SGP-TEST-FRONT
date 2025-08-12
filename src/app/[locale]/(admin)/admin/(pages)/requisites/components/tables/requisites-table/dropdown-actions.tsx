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

import { IRequisites } from '../../../interfaces/requisites';
import DetailsRequisiteForm from '../../forms/details-requisite-form';
import DisableRequisiteForm from '../../forms/disable-requisite-form';
import EditRequisiteForm from '../../forms/edit-requisite-form';

export default function DropdownActions({
  requisite,
}: {
  requisite: IRequisites;
}) {
  const t = useTranslations('Admin.RequisitesPage.actions');

  const pathname = usePathname();
  const params = new URLSearchParams();

  const seeRequisiteDisclosure = useDisclosure();
  const editRequisiteDisclosure = useDisclosure();
  const disableRequisiteDisclosure = useDisclosure();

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
            key === 'see' && seeRequisiteDisclosure.onOpen();
            key === 'edit' && editRequisiteDisclosure.onOpen();
            key === 'disable' && disableRequisiteDisclosure.onOpen();
          }}
        >
          <DropdownItem key="see" endContent={<IconEye size={20} />}>
            {t('details.action')}
          </DropdownItem>
          <DropdownItem key="edit" endContent={<IconEdit size={20} />}>
            {t('edit.action')}
          </DropdownItem>
          <DropdownItem key="disable" endContent={<IconTrash size={20} />}>
            {t('disable.action')}
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
      <MyModal
        modalTitle={t('details.title')}
        disclosure={seeRequisiteDisclosure}
      >
        <DetailsRequisiteForm requisite={requisite} />
      </MyModal>
      <MyModal
        modalTitle={t('disable.title')}
        disclosure={disableRequisiteDisclosure}
      >
        <DisableRequisiteForm
          requisiteId={requisite.id}
          pathname={pathname}
          params={params}
        />
      </MyModal>
      <MyModal
        modalTitle={t('edit.title')}
        disclosure={editRequisiteDisclosure}
      >
        <EditRequisiteForm
          requisite={requisite}
          pathname={pathname}
          params={params}
        />
      </MyModal>
    </div>
  );
}
