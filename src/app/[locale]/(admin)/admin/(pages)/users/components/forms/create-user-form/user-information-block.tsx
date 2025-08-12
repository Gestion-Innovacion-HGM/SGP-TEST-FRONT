import { useEffect } from 'react';

import { Select, SelectItem } from '@nextui-org/react';
import { useTranslations } from 'next-intl';

import { IGroups } from '@/app/[locale]/(admin)/admin/(pages)/groups/interfaces/groups';
import { IHirings } from '@/app/[locale]/(admin)/admin/(pages)/hirings/interfaces/hirings';
import { IProfiles } from '@/app/[locale]/(admin)/admin/(pages)/profiles/interfaces/profiles';
import { IServices } from '@/app/[locale]/(admin)/admin/(pages)/services/interfaces/services';
import useFormUserInfoOptions from '@/app/[locale]/(admin)/admin/(pages)/users/hooks/use-form-user-info-options';
import { IUserInfoBlock } from '@/app/[locale]/(admin)/admin/(pages)/users/interfaces/users';
import AutocompleteSelector from '@/components/ui/autocomplete-selector';
import useRolesActions from '@/hooks/use-roles-actions';

export default function UserInformationBlock({
  isEdit,
  profiles,
  hirings,
  groups,
  services,
  servicesValues,
  setServicesValues,
  setRolesValues,
  hiringValue,
  setHiringValue,
  groupValue,
  setGroupValue,
  profileValue,
  setProfileValue,
  sessionRoles,
  rolesValues,
  userRoles,
}: IUserInfoBlock & {
  isEdit?: boolean;
  sessionRoles: string[];
  userRoles?: string[];
}) {
  const { canPerformAction } = useRolesActions();
  const { rolesOptions } = useFormUserInfoOptions();

  const t = useTranslations('Admin.UsersPage.form.userInformation');

  return (
    <>
      <h5 className="font-medium leading-6">{t('label')}</h5>
      {isEdit && (
        <div>
          <p className="text-sm font-normal leading-6">Roles:</p>
          <p className="text-sm">{rolesValues}</p>
        </div>
      )}
      <Select
        label={t('roles.selectLabel')}
        placeholder={t('roles.selectPlaceholder')}
        selectionMode="multiple"
        selectedKeys={rolesValues}
        onSelectionChange={setRolesValues}
        labelPlacement="inside"
        className="w-full"
        classNames={{
          label: 'text-sm font-normal leading-6',
        }}
        defaultSelectedKeys={userRoles}
        isRequired
      >
        {rolesOptions
          ?.filter(({ key }: { key: string }) => {
            const roles = canPerformAction({
              roles: sessionRoles,
              action: isEdit ? 'update' : 'create',
              targetRoles: isEdit ? userRoles : undefined,
            }) as string[];

            return roles?.includes(key);
          })
          ?.map((role) => {
            return (
              <SelectItem key={role.key} value={role.key}>
                {role.label}
              </SelectItem>
            );
          })}
      </Select>
      {!isEdit && (
        <>
          <AutocompleteSelector
            label={t('hiring.selectLabel')}
            data={(hirings as IHirings[]).map((hiring) => hiring.type)}
            selectedData={hiringValue}
            setSelectedData={setHiringValue}
            param="hiring"
          />
          <AutocompleteSelector
            label={t('group.selectLabel')}
            data={(groups as IGroups[]).map((group) => group.name)}
            selectedData={groupValue}
            setSelectedData={setGroupValue}
            param="group"
          />
          {groupValue && groupValue?.length > 0 && (
            <AutocompleteSelector
              label={t('services.selectLabel')}
              data={(services as IServices[]).map((service) => service?.name)}
              selectedData={servicesValues}
              setSelectedData={setServicesValues}
              param="service"
              multipleValues
            />
          )}
          {servicesValues && servicesValues?.length > 0 && (
            <AutocompleteSelector
              label={t('profile.selectLabel')}
              data={(profiles as IProfiles[]).map((profile) => profile?.name)}
              selectedData={profileValue}
              setSelectedData={setProfileValue}
              param="profile"
            />
          )}
        </>
      )}
    </>
  );
}
