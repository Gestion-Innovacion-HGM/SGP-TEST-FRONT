'use client';

import { Button } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import toast from 'react-hot-toast';

import { sendMessageToReviewer } from '../actions';
import { IDocumentsList } from '../interfaces/documents';
import DocumentItem from './document-item';

export default function DocumentsList({
  documents = [],
  selectedTab,
  userId,
}: IDocumentsList) {
  const t = useTranslations('Dashboard.documents');

  const allAttachmentsNotEmpty = documents.every(
    (document) => document.attachments.length > 0
  );
  const allAttachmentsNotExpired = documents.every(
    (document) => document.hasExpiration
  );

  return (
    <>
      {documents.length > 0 ? (
        <div className="flex flex-col gap-10">
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {documents.map((document, index) => (
              <DocumentItem
                key={index}
                name={document.name}
                state={document.state}
                format={document.format}
                description={document.description}
                attachments={document.attachments}
                hasExpiration={document.hasExpiration}
                expirationDate={document.expirationDate}
                rejectionMessage={document.rejectionMessage}
                createdAt={document.createdAt}
                updatedAt={document.updatedAt}
              />
            ))}
          </div>
          {selectedTab === 'pending' && (
            <Button
              color="primary"
              isDisabled={!allAttachmentsNotEmpty || allAttachmentsNotExpired}
              onClick={async () => {
                const res = await sendMessageToReviewer(
                  'simonjt.s2001@gmail.com',
                  userId
                );

                if (res.type === 'success') {
                  toast.success(res.message);
                } else {
                  toast.error(res.message);
                }
              }}
            >
              {t('sendToReviewer')}
            </Button>
          )}
        </div>
      ) : (
        <h2 className="text-2xl font-bold text-center">{t('noDocuments')}</h2>
      )}
    </>
  );
}
