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

import { IProfiles } from '@/app/[locale]/(admin)/admin/(pages)/profiles/interfaces/profiles';
import MyModal from '@/components/ui/my-modal';

import { IRequisites } from '../../../../requisites/interfaces/requisites';
import DetailsProfileForm from '../../forms/details-profile-form';
import DisableProfileForm from '../../forms/disable-profile-form';
import EditProfileForm from '../../forms/edit-profile-form';

export default function DropdownActions({
  profile,
  requisites,
}: {
  profile: IProfiles;
  requisites: IRequisites[];
}) {
  const t = useTranslations('Admin.ProfilesPage.actions');

  const pathname = usePathname();
  const params = new URLSearchParams();

  const detailsProfileDisclosure = useDisclosure();
  const editProfileDisclosure = useDisclosure();
  const disableProfileDisclosure = useDisclosure();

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
            key === 'see' && detailsProfileDisclosure.onOpen();
            key === 'edit' && editProfileDisclosure.onOpen();
            key === 'disable' && disableProfileDisclosure.onOpen();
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
        disclosure={detailsProfileDisclosure}
      >
        <DetailsProfileForm profile={profile} />
      </MyModal>
      <MyModal modalTitle={t('edit.title')} disclosure={editProfileDisclosure}>
        <EditProfileForm
          profile={profile}
          requisites={requisites}
          pathname={pathname}
          params={params}
        />
      </MyModal>
      <MyModal
        modalTitle={t('disable.title')}
        disclosure={disableProfileDisclosure}
      >
        <DisableProfileForm
          profileId={profile.id}
          pathname={pathname}
          params={params}
        />
      </MyModal>
    </div>
  );
}
