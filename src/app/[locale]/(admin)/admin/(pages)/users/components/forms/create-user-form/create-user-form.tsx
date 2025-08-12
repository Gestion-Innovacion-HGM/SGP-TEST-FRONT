import { useTranslations } from 'next-intl';
import { redirect } from 'next/navigation';
import toast from 'react-hot-toast';

import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

import { createUser } from '../../../actions';
import useFormStates from '../../../hooks/use-form-states';
import { IUsersForm } from '../../../interfaces/users';
import PersonalInformationBlock from './personal-information-block';
import UbicationInformationBlock from './ubication-information-block';
import UserInformationBlock from './user-information-block';

export default function CreateUserForm({
  hirings,
  groups,
  departments,
  municipalities,
  pathname,
  params,
  sessionRoles,
}: IUsersForm & {
  sessionRoles: string[];
}) {
  const t = useTranslations('Admin.UsersPage.form');

  const {
    services,
    hiringValue,
    groupValue,
    profileValue,
    servicesValues,
    rolesValues,
    setHiringValue,
    setGroupValue,
    setProfileValue,
    setServicesValues,
    setRolesValues,
    onChangeDepartment,
    profiles,
  } = useFormStates();

  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await createUser(formData);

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
      <input type="hidden" name="hiringName" value={hiringValue} />
      <input type="hidden" name="groupName" value={groupValue} />
      <input type="hidden" name="profileName" value={profileValue} />
      <input
        type="hidden"
        name="servicesNames"
        value={servicesValues.map(String)}
      />
      <input
        type="hidden"
        name="roles"
        value={Array.from(rolesValues).map(String)}
      />
      <span className="text-xs text-red-500">{t('requiredFields')}</span>
      <PersonalInformationBlock />
      <UbicationInformationBlock
        departments={departments}
        municipalities={municipalities}
        onChangeDepartment={onChangeDepartment}
      />
      <UserInformationBlock
        hirings={hirings}
        hiringValue={hiringValue}
        setHiringValue={setHiringValue}
        groups={groups}
        groupValue={groupValue}
        setGroupValue={setGroupValue}
        profiles={profiles}
        services={services}
        setRolesValues={setRolesValues}
        servicesValues={servicesValues}
        setServicesValues={setServicesValues}
        profileValue={profileValue}
        setProfileValue={setProfileValue}
        sessionRoles={sessionRoles}
      />
      <SubmitButton
        loadingText={t('loadingBtn')}
        defaultText={t('submitBtn')}
      />
    </form>
  );
}
