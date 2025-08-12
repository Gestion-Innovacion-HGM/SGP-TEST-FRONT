import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { disableUser } from '../../actions';

export default function DisableUserForm({
  userId,
  pathname,
  params,
}: {
  userId: string;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.UsersPage.actions.disable');

  return (
    <form
      action={async () => {
        const { type, message } = await disableUser(userId);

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
