import { useTranslations } from 'next-intl';

export default function useUsersTableColumns() {
  const t = useTranslations('Admin.UsersPage.table');

  const INITIAL_VISIBLE_COLUMNS = [
    'firstName',
    'surame',
    'idDocument',
    'email',
    'militaryCard',
    'actions',
  ];

  const columns = [
    {
      key: 'id',
      label: t('id').toUpperCase(),
    },
    {
      key: 'firstName',
      label: t('firstName').toUpperCase(),
    },
    {
      key: 'secondName',
      label: t('secondName').toUpperCase(),
    },
    {
      key: 'surname',
      label: t('surname').toUpperCase(),
    },
    {
      key: 'secondSurname',
      label: t('secondSurname').toUpperCase(),
    },
    {
      key: 'email',
      label: t('email').toUpperCase(),
    },
    {
      key: 'birthdate',
      label: t('birthdate').toUpperCase(),
    },
    {
      key: 'sex',
      label: t('sex').toUpperCase(),
    },
    {
      key: 'idDocument',
      label: t('documentId').toUpperCase(),
    },
    {
      key: 'militaryCard',
      label: t('militaryId').toUpperCase(),
    },
    {
      key: 'roles',
      label: t('roles').toUpperCase(),
    },
    {
      key: 'actions',
      label: t('actions').toUpperCase(),
    },
  ];

  return { columns, INITIAL_VISIBLE_COLUMNS };
}
