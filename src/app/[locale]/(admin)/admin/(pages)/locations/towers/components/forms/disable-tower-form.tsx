import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { disableTower } from '../../actions';

export default function DisableTowerForm({
  towerId,
  pathname,
  params,
}: {
  towerId: string;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.LocationsPage.TowersTable.actions.disable');

  return (
    <form
      action={async () => {
        const { type, message } = await disableTower(towerId);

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
