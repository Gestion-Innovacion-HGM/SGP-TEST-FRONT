import {
  Accordion,
  AccordionItem,
  Button,
  Chip,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
} from '@nextui-org/react';
import {
  IconCheck,
  IconDotsVertical,
  IconFileCheck,
  IconPaperclip,
  IconTrash,
  IconX,
} from '@tabler/icons-react';
import toast from 'react-hot-toast';

import { IDocumentAttachment } from '../interfaces/documents';

export default function DocumentItemAttachment({
  t,
  attachments,
  handleAttachmentStatus,
  user,
}: IDocumentAttachment) {
  return (
    <Accordion aria-label="attachments" variant="shadow">
      <AccordionItem
        classNames={{
          title: 'text-base',
        }}
        key="attachments"
        title="Attachments"
      >
        {attachments.length > 0 ? (
          attachments.map(({ filename, status }, index) => (
            <div key={index} className="flex w-full items-center p-3">
              <Button color="primary" variant="light" isIconOnly isDisabled>
                <IconPaperclip size={20} />
              </Button>
              <p className="text-sm truncate">{filename.slice(0, 15)}</p>
              <div className="ml-auto flex items-center gap-2">
                <Chip
                  color={`${
                    status.toLowerCase().includes('aprobado')
                      ? 'success'
                      : status.toLowerCase().includes('rechazado')
                        ? 'danger'
                        : status.toLowerCase().includes('pendiente')
                          ? 'warning'
                          : 'default'
                  }`}
                  className="text-xs h-5 xl:ml-10"
                  size="sm"
                  variant="flat"
                >
                  {t('chips.' + status)}
                </Chip>
                <Dropdown>
                  <DropdownTrigger>
                    <Button isIconOnly size="sm" variant="light">
                      <IconDotsVertical className="text-default-300" />
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu
                    onAction={async (key) => {
                      const res = await handleAttachmentStatus(
                        user.userDocumentId,
                        filename,
                        key.toString()
                      );

                      if (res?.type === 'success') {
                        toast.success(res.message);
                      } else {
                        toast.error(res.message);
                      }
                    }}
                    disabledKeys={[status]}
                  >
                    <DropdownItem
                      key="APROBADO"
                      endContent={<IconCheck size={20} />}
                    >
                      {t('actions.APROBADO')}
                    </DropdownItem>
                    <DropdownItem
                      key="REVISADO"
                      endContent={<IconFileCheck size={20} />}
                    >
                      {t('actions.REVISADO')}
                    </DropdownItem>
                    <DropdownItem
                      key="RECHAZADO"
                      endContent={<IconX size={20} />}
                    >
                      {t('actions.RECHAZADO')}
                    </DropdownItem>
                    <DropdownItem
                      key="ELIMINADO"
                      endContent={<IconTrash size={20} />}
                    >
                      {t('actions.ELIMINADO')}
                    </DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </div>
          ))
        ) : (
          <p className="text-sm text-foreground-500 p-5">
            {t('noAttachments')}
          </p>
        )}
      </AccordionItem>
    </Accordion>
  );
}
