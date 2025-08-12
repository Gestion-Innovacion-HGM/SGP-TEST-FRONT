import { Input } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { createTower } from '../../actions';

export default function CreateTowerForm({
  pathname,
  params,
}: {
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.LocationsPage.TowersTable.form');

  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await createTower(formData);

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
        minLength={3}
        maxLength={20}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        isRequired
      />
      <SubmitButton
        loadingText={t('loadingBtn')}
        defaultText={t('submitBtn')}
      />
    </form>
  );
}
