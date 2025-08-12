import { Input, Radio, RadioGroup, Textarea } from '@nextui-org/react';
import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { editRequisite } from '../../actions';
import { IRequisites } from '../../interfaces/requisites';
import { useState } from 'react';

export default function EditRequisiteForm({
  requisite,
  pathname,
  params,
}: {
  requisite: IRequisites;
  pathname: string;
  params: URLSearchParams;
}) {
  const t = useTranslations('Admin.RequisitesPage.form');
  const btnTranslation = useTranslations('Admin.RequisitesPage.actions.edit');

  const [isValidityRequired, setIsValidityRequired] = useState('false');

  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await editRequisite(
          requisite.id,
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
      <span className="text-xs text-red-500">{t('requiredFields')}</span>
      <Input
        label={t('inputLabel')}
        placeholder={t('inputPlaceholder')}
        name="name"
        type="text"
        defaultValue={requisite.name}
        minLength={4}
        maxLength={80}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        isRequired
      />
      <div className="flex gap-5">
        <RadioGroup
          label={t("hasExpiration")}
          name="isValidityRequired"
          orientation="horizontal"
          value={isValidityRequired}
          onValueChange={setIsValidityRequired}
          isRequired
        >
          <Radio value="true">{t("hasExpirationYes")}</Radio>
          <Radio value="false">{t("hasExpirationNo")}</Radio>
        </RadioGroup>
      </div>
      {isValidityRequired === 'true' && (
        <>
          <div>
            <Input
              label={t("expirationValue")}
              name="validityValue"
              type="number"
              labelPlacement="inside"
              classNames={{
                label: 'text-sm font-normal leading-6',
              }}
              isRequired
            />
          </div>
          <div>
            <RadioGroup
              label={t("expirationUnit")}
              name="validityUnit"
              orientation="horizontal"
              isRequired
            >
              <Radio value="DIA">{t("days")}</Radio>
              <Radio value="MES">{t("months")}</Radio>
              <Radio value="AÑO">{t("years")}</Radio>
            </RadioGroup>
          </div>
        </>
      )}
      <Textarea
        label={t('textareaLabel')}
        placeholder={t('textareaPlaceholder')}
        name="description"
        type="text"
        defaultValue={requisite.description}
        minLength={4}
        maxLength={500}
        labelPlacement="inside"
      />
      <Input
        label={t('formatLabel')}
        placeholder={t('formatPlaceholder')}
        name="format"
        type="text"
        defaultValue={requisite.format}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
      />
      <SubmitButton
        loadingText={btnTranslation('loadingBtn')}
        defaultText={btnTranslation('submitBtn')}
      />
    </form>
  );
}
