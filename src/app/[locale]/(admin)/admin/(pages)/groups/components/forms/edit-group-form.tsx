import { Input } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { editGroup } from '../../actions';
import { IGroups } from '../../interfaces/groups';

export default function EditGroupForm({
  group,
  pathname,
  params,
}: {
  group: IGroups;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.GroupsPage.form');
  const btnTranslations = useTranslations('Admin.GroupsPage.actions.edit');

  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await editGroup(group.id, formData);

        return formDispatchResponse({
          pathname,
          type,
          toast,
          params,
          redirect,
          message,
          messages,
        });
      }}
      className="flex flex-col gap-5"
    >
      <span className="text-xs text-red-500">{t('requiredFields')}</span>
      <Input
        label={t('inputLabel')}
        placeholder={t('inputPlaceholder')}
        name="name"
        type="text"
        defaultValue={group.name}
        minLength={10}
        maxLength={80}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        isRequired
      />
      <SubmitButton
        loadingText={btnTranslations('loadingBtn')}
        defaultText={btnTranslations('submitBtn')}
      />
    </form>
  );
}
