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

import { IHirings } from '@/app/[locale]/(admin)/admin/(pages)/hirings/interfaces/hirings';
import MyModal from '@/components/ui/my-modal';

import { IRequisites } from '../../../../requisites/interfaces/requisites';
import DetailsHiringForm from '../../forms/details-hiring-form';
import DisableHiringForm from '../../forms/disable-hiring-form';
import EditHiringForm from '../../forms/edit-hiring-form';

export default function DropdownActions({
  hiring,
  requisites,
}: {
  hiring: IHirings;
  requisites: IRequisites[];
}) {
  const t = useTranslations('Admin.HiringsPage.actions');

  const pathname = usePathname();
  const params = new URLSearchParams();

  const detailsHiringDisclosure = useDisclosure();
  const editHiringDisclosure = useDisclosure();
  const disableUserDisclosure = useDisclosure();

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
            key === 'see' && detailsHiringDisclosure.onOpen();
            key === 'edit' && editHiringDisclosure.onOpen();
            key === 'disable' && disableUserDisclosure.onOpen();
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
      <MyModal
        modalTitle={t('details.title')}
        disclosure={detailsHiringDisclosure}
      >
        <DetailsHiringForm hiring={hiring} requisites={requisites} />
      </MyModal>
      <MyModal modalTitle={t('edit.title')} disclosure={editHiringDisclosure}>
        <EditHiringForm
          hiring={hiring}
          requisites={requisites}
          pathname={pathname}
          params={params}
        />
      </MyModal>
      <MyModal
        modalTitle={t('disable.title')}
        disclosure={disableUserDisclosure}
      >
        <DisableHiringForm
          hiringId={hiring.id}
          pathname={pathname}
          params={params}
        />
      </MyModal>
    </div>
  );
}
