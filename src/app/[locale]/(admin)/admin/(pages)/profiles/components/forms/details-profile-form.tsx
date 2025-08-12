import { IconCheck } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { IProfiles } from '../../interfaces/profiles';

export default function DetailsProfileForm({
  profile,
}: {
  profile: IProfiles;
}) {
  const t = useTranslations('Admin.ProfilesPage.form');

  return (
    <form className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <p>{t('inputLabel')}</p>
        <p className="text-sm text-default-500">{profile.name}</p>
      </div>
      <div className="flex flex-col gap-3">
        <p>{t('requisites.title')}</p>
        <ul className="flex flex-col gap-2">
          {profile.requisites.map((requisite) => (
            <li key={requisite.id} className="flex items-center gap-2">
              <IconCheck className="flex-shrink-0" size={15} />
              <p className="text-sm text-default-500">{requisite.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </form>
  );
}
