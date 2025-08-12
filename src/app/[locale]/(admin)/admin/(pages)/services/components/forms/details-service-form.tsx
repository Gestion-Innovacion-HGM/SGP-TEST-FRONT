import { useEffect, useState } from 'react';

import { Input, Select, SelectItem } from '@nextui-org/react';
import { IconBuilding, IconCheck, IconUserCircle } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import AutocompleteSelector from '@/components/ui/autocomplete-selector';
import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { IGroups } from '../../../groups/interfaces/groups';
import { IFloors } from '../../../locations/floors/interfaces/floors';
import { ITowers } from '../../../locations/towers/interfaces/towers';
import { IProfiles } from '../../../profiles/interfaces/profiles';
import { IRequisites } from '../../../requisites/interfaces/requisites';
import { editService } from '../../actions';
import useFormSelectOptions from '../../hooks/use-form-select-options';
import { IServices } from '../../interfaces/services';
import AddLocation from '../add-location/add-location';

export default function DetailsServiceForm({
  service,
}: {
  service: IServices;
}) {
  const categoryOptions = useFormSelectOptions();

  const t = useTranslations('Admin.ServicesPage.form');

  return (
    <form className="flex flex-col gap-5">
      <div>
        <p>{t('service.inputLabel')}</p>
        <p className="text-sm text-default-500">{service.name}</p>
      </div>
      <Select
        label={t('category.selectLabel')}
        placeholder={t('category.selectPlaceholder')}
        className="w-full"
        name="category"
        items={categoryOptions}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultSelectedKeys={[service.category]}
        isRequired
        isDisabled
      >
        {(category) => (
          <SelectItem key={category.key} value={category.key}>
            {category.label}
          </SelectItem>
        )}
      </Select>
      <Input
        label={t('code.inputLabel')}
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={service?.code?.toString()}
        isDisabled
      />
      <Input
        label={t('costCenter.inputLabel')}
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={service?.costCenter}
        isRequired
        isDisabled
      />
      <Input
        label={t('qualificationDistinctiveNumber.inputLabel')}
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={service?.qualificationDistinctiveNumber}
        isRequired
        isDisabled
      />
      <div className="flex flex-col gap-3">
        <p>{t('group.selectLabel')}</p>
        <p className="text-sm text-default-500">{service.group.name}</p>
      </div>
      <div className="flex flex-col gap-3">
        <p>{t('profile.title')}</p>
        <ul className="flex flex-col gap-2">
          {service.profiles.map((profile) => (
            <li key={profile.id} className="flex items-center gap-2">
              <IconUserCircle className="flex-shrink-0" size={15} />
              <p className="text-sm text-default-500">{profile.name}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-3">
        <p>{t('requisite.title')}</p>
        <ul className="flex flex-col gap-2">
          {service.requisites.map((requisite) => (
            <li key={requisite.id} className="flex items-center gap-2">
              <IconCheck className="flex-shrink-0" size={15} />
              <p className="text-sm text-default-500">{requisite.name}</p>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col gap-2">
        <label className="block text-sm font-medium leading-6 text-white">
          {t('locations.label')}
        </label>
        <ul className="flex flex-col gap-2">
          {service.locations.map((location, i) => (
            <li key={i} className="flex items-center gap-2">
              <IconBuilding className="flex-shrink-0" size={15} />
              <p className="text-sm text-default-500">
                {location.tower} - {location.floor}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </form>
  );
}
