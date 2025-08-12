import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { disableRequisite } from '../../actions';

export default function DisableRequisiteForm({
  requisiteId,
  pathname,
  params,
}: {
  requisiteId: string;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.RequisitesPage.actions.disable');

  return (
    <form
      action={async () => {
        const { type, message } = await disableRequisite(requisiteId);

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
