import { useTranslations } from 'next-intl';

export default function useFormPersonalInfoOptions() {
  const genderTranslations = useTranslations(
    'Admin.UsersPage.form.personalInformation.genderOptions'
  );
  const documentTypeTranslations = useTranslations(
    'Admin.UsersPage.form.personalInformation.documentTypeOptions'
  );
  const militaryCardTranslations = useTranslations(
    'Admin.UsersPage.form.personalInformation.militaryCardClassOptions'
  );

  const genderOptions = [
    {
      key: 'Hombre',
      label: genderTranslations('man'),
    },
    {
      key: 'Mujer',
      label: genderTranslations('woman'),
    },
    {
      key: 'Indeterminado o intersexual',
      label: genderTranslations('undetermined'),
    },
  ];

  const documentTypeOptions = [
    {
      key: 'CC',
      label: documentTypeTranslations('cc'),
    },
    {
      key: 'CE',
      label: documentTypeTranslations('ce'),
    },
    {
      key: 'PA',
      label: documentTypeTranslations('pa'),
    },
  ];

  const militaryCardClassOptions = [
    {
      key: 'PRIMERA CLASE',
      label: militaryCardTranslations('firstClass'),
    },
    {
      key: 'SEGUNDA CLASE',
      label: militaryCardTranslations('secondClass'),
    },
  ];

  return { genderOptions, documentTypeOptions, militaryCardClassOptions };
}
