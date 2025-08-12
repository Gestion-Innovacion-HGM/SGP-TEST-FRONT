import { useEffect, useMemo } from 'react';

import { useTranslations } from 'next-intl';
import {
  redirect,
  usePathname,
  useRouter,
  useSearchParams,
} from 'next/navigation';
import toast from 'react-hot-toast';

import { editUser } from '@/app/[locale]/(admin)/admin/(pages)/users/actions';
import PersonalInformationBlock from '@/app/[locale]/(admin)/admin/(pages)/users/components/forms/create-user-form/personal-information-block';
import UbicationInformationBlock from '@/app/[locale]/(admin)/admin/(pages)/users/components/forms/create-user-form/ubication-information-block';
import UserInformationBlock from '@/app/[locale]/(admin)/admin/(pages)/users/components/forms/create-user-form/user-information-block';
import useFormStates from '@/app/[locale]/(admin)/admin/(pages)/users/hooks/use-form-states';
import {
  IUsers,
  IUsersForm,
} from '@/app/[locale]/(admin)/admin/(pages)/users/interfaces/users';
import SubmitButton from '@/components/ui/submit-button';
import { formDispatchResponse } from '@/utils/utils';

export default function EditUserForm({
  departments,
  municipalities,
  user,
  sessionRoles,
}: IUsersForm & {
  user: IUsers;
  sessionRoles: string[];
}) {
  const { rolesValues, setRolesValues, onChangeDepartment } = useFormStates();

  const router = useRouter();

  const t = useTranslations('Admin.UsersPage.editForm');

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = useMemo(
    () => new URLSearchParams(searchParams.toString()),
    [searchParams]
  );

  useEffect(() => {
    router.replace(`${pathname}?department=${user?.address?.state}`);
  }, []);

  useEffect(() => {
    setRolesValues(new Set(user?.roles));
  }, [user]);

  return (
    <form
      action={async (formData) => {
        const { type, message, messages } = await editUser(user?.id, formData);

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
        name="roles"
        value={Array.from(rolesValues).map(String)}
      />
      <span className="text-xs text-red-500">{t('requiredFields')}</span>
      <PersonalInformationBlock user={user} isEdit />
      <UbicationInformationBlock
        user={user}
        departments={departments}
        municipalities={municipalities}
        onChangeDepartment={onChangeDepartment}
      />
      <UserInformationBlock
        sessionRoles={sessionRoles}
        rolesValues={rolesValues}
        setRolesValues={setRolesValues}
        userRoles={user.roles}
        isEdit
      />
      <SubmitButton
        defaultText={t('submitBtn')}
        loadingText={t('loadingBtn')}
      />
    </form>
  );
}
