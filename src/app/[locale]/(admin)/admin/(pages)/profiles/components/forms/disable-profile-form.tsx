import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { disableProfile } from '../../actions';

export default function DisableProfileForm({
  profileId,
  pathname,
  params,
}: {
  profileId: string;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.ProfilesPage.actions.disable');

  return (
    <form
      action={async () => {
        const { type, message } = await disableProfile(profileId);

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
