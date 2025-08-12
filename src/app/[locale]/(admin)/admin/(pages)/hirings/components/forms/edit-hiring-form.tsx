import { useEffect, useState } from 'react';

import { Input } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import AutocompleteSelector from '@/components/ui/autocomplete-selector';
import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { IRequisites } from '../../../requisites/interfaces/requisites';
import { editHiring } from '../../actions';
import { IHirings } from '../../interfaces/hirings';

export default function EditHiringForm({
  hiring,
  requisites,
  pathname,
  params,
}: {
  hiring: IHirings;
  requisites: IRequisites[];
  pathname: string;
  params: URLSearchParams;
}) {
  const [requisitesValues, setRequisitesValues] = useState<string[]>([]);

  const t = useTranslations('Admin.HiringsPage.form');
  const btnTranslations = useTranslations('Admin.HiringsPage.actions.edit');

  useEffect(() => {
    setRequisitesValues(hiring.requisites.map((requisite) => requisite.name));
  }, []);

  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await editHiring(
          hiring.id,
          formData
        );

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
        name="type"
        type="text"
        defaultValue={hiring.type}
        minLength={3}
        maxLength={40}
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
        loadingText={btnTranslations('loadingBtn')}
        defaultText={btnTranslations('submitBtn')}
      />
    </form>
  );
}
