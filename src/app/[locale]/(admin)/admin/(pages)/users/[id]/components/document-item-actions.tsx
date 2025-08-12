import React from 'react';

import {
  Button,
  Chip,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  useDisclosure,
} from '@nextui-org/react';
import {
  IconCheck,
  IconDotsVertical,
  IconHourglassHigh,
  IconX,
} from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import toast from 'react-hot-toast';

import { handleDocumentStatus } from '../actions';

export default function DocumentItemActions({
  name,
  state,
  user,
  disclosureRejectModal,
}: {
  name: string;
  state: string;
  disclosureRejectModal: ReturnType<typeof useDisclosure>;
} & {
  user: {
    userDocumentId: string;
    userId: string;
    userEmail: string;
  };
}) {
  const t = useTranslations('Admin.UsersPage.documents.document');
  return (
    <div className="flex gap-2 items-center justify-start max-xl:justify-between mb-auto">
      <Chip
        color={`${
          state.toLowerCase().includes('aprobado')
            ? 'success'
            : state.toLowerCase().includes('rechazado')
              ? 'danger'
              : state.toLowerCase().includes('pendiente')
                ? 'warning'
                : 'default'
        }`}
        className="text-xs h-5 xl:ml-10"
        size="sm"
        variant="flat"
      >
        {t('chips.' + state)}
      </Chip>
      <Dropdown>
        <DropdownTrigger>
          <Button isIconOnly size="sm" variant="light">
            <IconDotsVertical className="text-default-300" />
          </Button>
        </DropdownTrigger>
        <DropdownMenu
          onAction={async (key) => {
            if (key.toString() === 'RECHAZADO') {
              return disclosureRejectModal.onOpen();
            }

            const res = await handleDocumentStatus(
              user.userId,
              name,
              key as string
            );

            if (res.type === 'success') {
              toast.success(res.message);
            } else {
              toast.error(res.message);
            }
          }}
          disabledKeys={[state]}
        >
          <DropdownItem key="APROBADO" endContent={<IconCheck size={20} />}>
            {t('actions.APROBADO')}
          </DropdownItem>
          <DropdownItem key="RECHAZADO" endContent={<IconX size={20} />}>
            {t('actions.RECHAZADO')}
          </DropdownItem>
          <DropdownItem
            key="PENDIENTE"
            endContent={<IconHourglassHigh size={20} />}
          >
            {t('actions.PENDIENTE')}
          </DropdownItem>
        </DropdownMenu>
      </Dropdown>
    </div>
  );
}
