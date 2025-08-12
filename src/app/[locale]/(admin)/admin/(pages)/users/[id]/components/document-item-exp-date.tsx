import { DatePicker } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import toast from 'react-hot-toast';

import { handleDocumentExpedition } from '../actions';

export default function DocumentItemExpDate({
  documentName,
  filename,
  hasExpiration,
  expirationDate,
  user,
}: {
  documentName: string;
  hasExpiration: boolean;
  expirationDate: string;
  filename: string;
  user: {
    userDocumentId: string;
    userId: string;
    userEmail: string;
  };
}) {
  const t = useTranslations('Admin.UsersPage.documents.document');

  return (
    <div className="flex flex-col gap-1 w-full">
      {hasExpiration && (
        <span className="text-sm text-foreground-500">
          {t('expirationDate')}: {new Date(expirationDate).toLocaleDateString()}
        </span>
      )}
      <div className="flex flex-col gap-1">
        <p>{t('expeditionDate')}</p>
        <DatePicker
          variant="flat"
          showMonthAndYearPickers
          onChange={async (date) => {
            const res = await handleDocumentExpedition(
              user.userDocumentId,
              documentName,
              filename,
              date.toDate('America/Bogota').toLocaleDateString()
            );

            if (res?.type === 'success') {
              toast.success(res.message);
            } else {
              toast.error(res.message);
            }
          }}
          size="sm"
        />
      </div>
    </div>
  );
}
