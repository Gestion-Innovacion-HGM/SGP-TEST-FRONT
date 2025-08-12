'use client';

import { Button, Chip, Tooltip } from '@nextui-org/react';
import { IconFile, IconPencil, IconUpload } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import useUploadFile from '../hooks/use-upload-file';
import { IDocuments } from '../interfaces/documents';

export default function DocumentItem({
  name,
  state,
  format,
  description,
  attachments = [],
  rejectionMessage,
}: IDocuments) {
  const {
    hiddenFileInput,
    handleUploadAttachment,
    handleEditAttachment,
    loading,
    handleOpenFileInput,
  } = useUploadFile();

  const t = useTranslations('Dashboard.documents.document');

  return (
    <div className="bg-default-50 flex flex-col gap-5 rounded-xl p-5">
      <div className="w-full flex max-xl:flex-col-reverse gap-4 justify-between">
        <div className="flex items-center gap-3">
          <Button radius="md" color="default" isIconOnly isDisabled>
            <IconFile size={30} />
          </Button>
          <div className="flex flex-col">
            <Tooltip content={name}>
              <p className="text-lg font-semibold">{name?.slice(0, 20)}...</p>
            </Tooltip>
            {format && (
              <p className="text-sm text-foreground-500">
                {t('format')}: {format}
              </p>
            )}
          </div>
        </div>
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
      </div>
      {description && (
        <div>
          <p className="text-sm text-foreground-500">{description}</p>
        </div>
      )}
      {rejectionMessage?.length && (
        <p className="text-sm text-foreground-500">{rejectionMessage}</p>
      )}
      {state === 'PENDIENTE' && (
        <div className="flex gap-2">
          <input
            ref={hiddenFileInput}
            onChange={(e) =>
              attachments.length
                ? handleEditAttachment(e, name)
                : handleUploadAttachment(e, name)
            }
            className="hidden"
            type="file"
            id="file-upload"
            accept=".pdf"
            disabled={loading}
          />
          <Button
            color="primary"
            className="text-sm"
            variant="flat"
            onClick={handleOpenFileInput}
            isDisabled={loading ? true : attachments?.length ? true : false}
            fullWidth
          >
            {t('upload')}
            <IconUpload size={20} />
          </Button>
          <Button
            color="warning"
            className="text-sm"
            variant="flat"
            onClick={handleOpenFileInput}
            isDisabled={loading ? true : !attachments?.length ? true : false}
            fullWidth
          >
            {t('edit')}
            <IconPencil size={20} />
          </Button>
        </div>
      )}
    </div>
  );
}
