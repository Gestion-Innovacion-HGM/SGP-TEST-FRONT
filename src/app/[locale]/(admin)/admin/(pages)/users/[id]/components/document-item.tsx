'use client';

import { useState } from 'react';

import { Button, useDisclosure } from '@nextui-org/react';
import { IconDownload } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { handleAttachmentStatus } from '../actions';
import useDownloadFile from '../hooks/use-download-file';
import { IDocuments } from '../interfaces/documents';
import DocumentItemActions from './document-item-actions';
import DocumentItemAttachment from './document-item-attachment';
import DocumentItemExpDate from './document-item-exp-date';
import DocumentItemHeader from './document-item-header';
import PdfModal from './modals/pdf-modal';
import RejectModal from './modals/reject-modal';

export default function DocumentItem({
  name: documentName,
  description,
  state,
  format,
  attachments,
  expirationDate,
  hasExpiration,
  createdAt,
  user,
}: IDocuments & {
  user: {
    userDocumentId: string;
    userId: string;
    userEmail: string;
  };
}) {
  const disclosureRejectModal = useDisclosure();
  const disclosurePdfViewer = useDisclosure();
  const t = useTranslations('Admin.UsersPage.documents.document');

  const lastAttachmentUploaded = attachments.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
  const { pdfData } = useDownloadFile({
    userId: user.userId,
    filename: lastAttachmentUploaded[0]?.filename ?? '',
  });
  const [showPdf, setShowPdf] = useState(false);

  return (
    <>
      <PdfModal
        pdfData={pdfData}
        showPdf={showPdf}
        disclosurePdfViewer={disclosurePdfViewer}
      />
      <RejectModal
        user={user}
        name={documentName}
        disclosureRejectModal={disclosureRejectModal}
      />
      <div className="bg-default-50 flex flex-col gap-5 rounded-xl p-5 w-full">
        <div className="w-full flex max-xl:flex-col-reverse gap-4 justify-between">
          <DocumentItemHeader
            name={documentName}
            format={format}
            createdAt={createdAt}
          />
          <DocumentItemActions
            name={documentName}
            state={state}
            user={user}
            disclosureRejectModal={disclosureRejectModal}
          />
        </div>
        {description && (
          <div>
            <p className="text-sm text-foreground-500">{description}</p>
          </div>
        )}
        <div className="flex items-end gap-5 w-full">
          <DocumentItemExpDate
            documentName={documentName}
            filename={lastAttachmentUploaded[0]?.filename ?? ''}
            hasExpiration={hasExpiration}
            expirationDate={expirationDate}
            user={user}
          />
          <Button
            color="primary"
            variant="ghost"
            onClick={() => {
              setShowPdf(!showPdf);
              disclosurePdfViewer.onOpen();
            }}
            isIconOnly
            isDisabled={!lastAttachmentUploaded[0]}
          >
            <IconDownload size={20} />
          </Button>
        </div>
        <DocumentItemAttachment
          t={t}
          user={user}
          attachments={attachments}
          handleAttachmentStatus={handleAttachmentStatus}
        />
      </div>
    </>
  );
}
