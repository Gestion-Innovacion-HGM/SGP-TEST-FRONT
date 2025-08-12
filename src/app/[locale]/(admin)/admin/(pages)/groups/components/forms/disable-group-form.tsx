import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { disableGroup } from '../../actions';

export default function DisableGroupForm({
  groupId,
  pathname,
  params,
}: {
  groupId: string;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.GroupsPage.actions.disable');

  return (
    <form
      action={async () => {
        const { type, message } = await disableGroup(groupId);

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
