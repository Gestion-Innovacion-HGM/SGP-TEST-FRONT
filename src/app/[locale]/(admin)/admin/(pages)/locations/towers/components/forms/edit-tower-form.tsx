import { Input } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { editTower } from '../../actions';
import { ITowers } from '../../interfaces/towers';

export default function EditTowerForm({
  tower,
  pathname,
  params,
}: {
  tower: ITowers;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.LocationsPage.TowersTable.form');
  const btnTranslations = useTranslations(
    'Admin.LocationsPage.TowersTable.actions.edit'
  );
  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await editTower(tower.id, formData);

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
        defaultValue={tower.name}
        minLength={3}
        maxLength={20}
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
