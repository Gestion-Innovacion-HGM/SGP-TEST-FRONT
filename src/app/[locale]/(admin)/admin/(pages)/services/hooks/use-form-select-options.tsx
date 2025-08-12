import { useTranslations } from 'next-intl';

export default function useFormSelectOptions() {
  const t = useTranslations('Admin.ServicesPage.form');

  const categoryOptions = [
    {
      key: 'ASISTENCIAL',
      label: t('category.assistanceLabel'),
    },
    {
      key: 'ADMINISTRATIVA',
      label: t('category.administrativeLabel'),
    },
  ];

  return categoryOptions;
}
