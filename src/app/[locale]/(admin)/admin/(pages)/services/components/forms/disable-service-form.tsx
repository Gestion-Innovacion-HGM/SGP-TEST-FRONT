import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { disableService } from '../../actions';

export default function DisableServiceForm({
  serviceId,
  pathname,
  params,
}: {
  serviceId: string;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.ServicesPage.actions.disable');

  return (
    <form
      action={async () => {
        const { type, message } = await disableService(serviceId);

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
