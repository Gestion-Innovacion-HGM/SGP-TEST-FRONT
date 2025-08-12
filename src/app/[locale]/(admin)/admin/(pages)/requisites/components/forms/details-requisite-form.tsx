import { Input, Textarea } from '@nextui-org/react';
import { useTranslations } from 'next-intl';

import { IRequisites } from '../../interfaces/requisites';

export default function DetailsRequisiteForm({
  requisite,
}: {
  requisite: IRequisites;
}) {
  const t = useTranslations('Admin.RequisitesPage.form');

  return (
    <form className="flex flex-col gap-5">
      <Input
        label={t('inputLabel')}
        placeholder={t('inputPlaceholder')}
        name="name"
        type="text"
        value={requisite.name}
        minLength={4}
        maxLength={80}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        isRequired
        isDisabled
      />
      <Textarea
        label={t('textareaLabel')}
        placeholder={t('textareaPlaceholder')}
        name="description"
        type="text"
        value={requisite.description}
        minLength={4}
        maxLength={500}
        labelPlacement="inside"
        isDisabled
      />
      <Input
        label={t('formatLabel')}
        placeholder={t('formatPlaceholder')}
        name="format"
        type="text"
        value={requisite.format}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        isDisabled
      />
    </form>
  );
}
