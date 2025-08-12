import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { disableHiring } from '../../actions';

export default function DisableHiringForm({
  hiringId,
  pathname,
  params,
}: {
  hiringId: string;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.HiringsPage.actions.disable');

  return (
    <form
      action={async () => {
        const { type, message } = await disableHiring(hiringId);

        return formDispatchResponse({
          pathname,
          type,
          toast,
          params,
          redirect,
          message,
        });
      }}
      className="flex flex-col gap-5"
    >
      <p>{t('confirm')}</p>
      <SubmitButton
        loadingText={t('loadingBtn')}
        defaultText={t('submitBtn')}
      />
    </form>
  );
}
