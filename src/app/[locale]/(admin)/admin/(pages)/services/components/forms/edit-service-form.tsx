import { useEffect, useState } from 'react';

import { Input, Select, SelectItem } from '@nextui-org/react';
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

export default function EditServiceForm({
  service,
  groups,
  profiles,
  requisites,
  pathname,
  params,
  towers,
  floors,
}: {
  service: IServices;
  groups: IGroups[];
  profiles: IProfiles[];
  requisites: IRequisites[];
  pathname: string;
  params: URLSearchParams;
  towers: ITowers[];
  floors: IFloors[];
}) {
  const categoryOptions = useFormSelectOptions();
  const [groupValue, setGroupValue] = useState<string[]>([]);
  const [profilesValues, setProfilesValues] = useState<string[]>([]);
  const [requisitesValues, setRequisitesValues] = useState<string[]>([]);
  const [locations, setLocations] = useState([{ tower: '', floor: '' }]);
  const [towerValue, setTowerValue] = useState<string[]>([]);
  const [floorValue, setFloorValue] = useState<string[]>([]);

  const t = useTranslations('Admin.ServicesPage.form');
  const btnTranslations = useTranslations('Admin.ServicesPage.actions.edit');

  useEffect(() => {
    setGroupValue([service.group.name]);
    setProfilesValues(service.profiles.map((profile) => profile.name));
    setRequisitesValues(service.requisites.map((requisite) => requisite.name));
    setLocations(
      service.locations.map(({ tower, floor }) => ({ tower, floor }))
    );
    setTowerValue(service.locations.map(({ tower }) => tower));
    setFloorValue(service.locations.map(({ floor }) => floor));
  }, [service]);

  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await editService(
          service.id,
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
      <input type="hidden" name="groupName" value={groupValue} />
      <input
        type="hidden"
        name="profilesNames"
        value={profilesValues.map(String)}
      />
      <input
        type="hidden"
        name="requisitesNames"
        value={requisitesValues.map(String)}
      />
      <input type="hidden" name="locations" value={JSON.stringify(locations)} />
      <span className="text-xs text-red-500">{t('requiredFields')}</span>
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
      >
        {(category) => (
          <SelectItem key={category.key} value={category.key}>
            {category.label}
          </SelectItem>
        )}
      </Select>
      <Input
        label={t('service.inputLabel')}
        placeholder={t('service.inputPlaceholder')}
        name="name"
        type="text"
        minLength={3}
        maxLength={80}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={service.name}
        isRequired
      />
      <Input
        label={t('code.inputLabel')}
        placeholder={t('code.inputPlaceholder')}
        name="code"
        type="text"
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={service?.code?.toString()}
      />
      <Input
        label={t('costCenter.inputLabel')}
        placeholder={t('costCenter.inputPlaceholder')}
        name="costCenter"
        type="text"
        minLength={4}
        maxLength={4}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={service?.costCenter}
        isRequired
      />
      <Input
        label={t('qualificationDistinctiveNumber.inputLabel')}
        placeholder={t('qualificationDistinctiveNumber.inputPlaceholder')}
        name="qualificationDistinctiveNumber"
        type="text"
        minLength={11}
        maxLength={11}
        labelPlacement="inside"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultValue={service?.qualificationDistinctiveNumber}
        isRequired
      />
      <AutocompleteSelector
        label={t('group.selectLabel')}
        data={groups?.map((group) => group.name)}
        selectedData={groupValue}
        setSelectedData={setGroupValue}
        param="group"
      />
      <AutocompleteSelector
        label={t('profile.selectLabel')}
        data={profiles?.map((profile) => profile.name)}
        selectedData={profilesValues}
        setSelectedData={setProfilesValues}
        param="profile"
        multipleValues
      />
      <AutocompleteSelector
        label={t('requisite.selectLabel')}
        data={requisites?.map((requisite) => requisite.name)}
        selectedData={requisitesValues}
        setSelectedData={setRequisitesValues}
        param="requisite"
        multipleValues
      />
      <div className="flex flex-col gap-2">
        <label className="block text-sm font-medium leading-6 text-white">
          {t('locations.label')}
        </label>
        <AddLocation
          towerLabel={t('locations.tower')}
          floorLabel={t('locations.floor')}
          addBtn={t('locations.addBtn')}
          removeBtn={t('locations.removeBtn')}
          locations={locations}
          setLocations={setLocations}
          towers={towers?.map((tower) => tower.name)}
          floors={floors?.map((floor) => floor.name)}
          towerValue={towerValue}
          setTowerValue={setTowerValue}
          floorValue={floorValue}
          setFloorValue={setFloorValue}
        />
      </div>
      <SubmitButton
        defaultText={btnTranslations('submitBtn')}
        loadingText={btnTranslations('loadingBtn')}
      />
    </form>
  );
}
