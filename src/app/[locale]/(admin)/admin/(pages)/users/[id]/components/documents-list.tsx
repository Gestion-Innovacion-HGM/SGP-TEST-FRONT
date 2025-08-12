import { useTranslations } from 'next-intl';

import { IDocumentsList } from '../interfaces/documents';
import DocumentItem from './document-item';

export default function DocumentsList({
  documents,
  user,
  selectedTab,
}: IDocumentsList) {
  const t = useTranslations('Admin.UsersPage.documents');

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {documents.length > 0 ? (
        <>
          {documents?.map((document, index) => (
            <DocumentItem
              key={index}
              attachments={document.attachments}
              createdAt={document.createdAt}
              description={document.description}
              expirationDate={document.expirationDate}
              format={document.format}
              hasExpiration={document.hasExpiration}
              name={document.name}
              state={document.state}
              updatedAt={document.updatedAt}
              user={user}
            />
          ))}
        </>
      ) : (
        <h2 className="text-2xl font-bold text-center col-span-3">
          {t('noDocuments')}
        </h2>
      )}
    </div>
  );
}
