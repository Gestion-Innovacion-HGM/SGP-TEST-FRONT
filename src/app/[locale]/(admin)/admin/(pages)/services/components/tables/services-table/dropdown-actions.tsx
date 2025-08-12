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

import { IServices } from '@/app/[locale]/(admin)/admin/(pages)/services/interfaces/services';
import MyModal from '@/components/ui/my-modal';

import { IGroups } from '../../../../groups/interfaces/groups';
import { IFloors } from '../../../../locations/floors/interfaces/floors';
import { ITowers } from '../../../../locations/towers/interfaces/towers';
import { IProfiles } from '../../../../profiles/interfaces/profiles';
import { IRequisites } from '../../../../requisites/interfaces/requisites';
import DetailsServiceForm from '../../forms/details-service-form';
import DisableServiceForm from '../../forms/disable-service-form';
import EditServiceForm from '../../forms/edit-service-form';

export default function DropdownActions({
  service,
  floors,
  towers,
  groups,
  profiles,
  requisites,
}: {
  service: IServices;
  floors: IFloors[];
  towers: ITowers[];
  groups: IGroups[];
  profiles: IProfiles[];
  requisites: IRequisites[];
}) {
  const pathname = usePathname();
  const params = new URLSearchParams();

  const t = useTranslations('Admin.ServicesPage.actions');

  const detailsServiceDisclosure = useDisclosure();
  const editServiceDisclosure = useDisclosure();
  const disableServiceDisclosure = useDisclosure();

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
            key === 'see' && detailsServiceDisclosure.onOpen();
            key === 'edit' && editServiceDisclosure.onOpen();
            key === 'disable' && disableServiceDisclosure.onOpen();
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
        disclosure={detailsServiceDisclosure}
      >
        <DetailsServiceForm service={service} />
      </MyModal>
      <MyModal modalTitle={t('edit.title')} disclosure={editServiceDisclosure}>
        <EditServiceForm
          service={service}
          floors={floors}
          groups={groups}
          profiles={profiles}
          requisites={requisites}
          towers={towers}
          params={params}
          pathname={pathname}
        />
      </MyModal>
      <MyModal
        modalTitle={t('disable.title')}
        disclosure={disableServiceDisclosure}
      >
        <DisableServiceForm
          serviceId={service.id}
          pathname={pathname}
          params={params}
        />
      </MyModal>
    </div>
  );
}
