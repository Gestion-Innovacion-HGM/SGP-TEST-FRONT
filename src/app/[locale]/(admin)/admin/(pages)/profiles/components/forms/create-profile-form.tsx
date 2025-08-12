import { useState } from 'react';

import { Input } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import AutocompleteSelector from '@/components/ui/autocomplete-selector';
import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { IRequisites } from '../../../requisites/interfaces/requisites';
import { createProfile } from '../../actions';

export default function CreateProfileForm({
  requisites,
  pathname,
  params,
}: {
  requisites: IRequisites[];
  pathname: string;
  params: URLSearchParams;
}) {
  const [requisitesValues, setRequisitesValues] = useState<string[]>([]);
  const t = useTranslations('Admin.ProfilesPage.form');

  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await createProfile(formData);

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
      <input
        type="hidden"
        name="requisitesNames"
        value={requisitesValues.map(String)}
      />
      <span className="text-xs text-red-500">{t('requiredFields')}</span>
      <Input
        label={t('inputLabel')}
        placeholder={t('inputPlaceholder')}
        name="name"
        type='text'
        minLength={3}
        maxLength={80}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        isRequired
      />
      <AutocompleteSelector
        label={t('requisites.selectLabel')}
        data={requisites.map((requisite) => requisite.name)}
        selectedData={requisitesValues}
        setSelectedData={setRequisitesValues}
        param="requisite"
        multipleValues
      />
      <SubmitButton
        loadingText={t('loadingBtn')}
        defaultText={t('submitBtn')}
      />
    </form>
  );
}
