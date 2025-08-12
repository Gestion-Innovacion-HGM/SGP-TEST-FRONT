import { IconCheck } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

import { IRequisites } from '../../../requisites/interfaces/requisites';
import { IHirings } from '../../interfaces/hirings';

export default function DetailsHiringForm({ hiring }: { hiring: IHirings }) {
  const t = useTranslations('Admin.HiringsPage.form');

  return (
    <form className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <p>{t('inputLabel')}</p>
        <p className="text-sm text-default-500">{hiring.type}</p>
      </div>
      <div className="flex flex-col gap-3">
        <p>{t('requisites.title')}</p>
        <ul className="flex flex-col gap-2">
          {hiring.requisites.map((requisite) => (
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
