import { useTranslations } from 'next-intl';

export default function useTowersTableColumns() {
  const t = useTranslations('Admin.LocationsPage.TowersTable.table');

  const INITIAL_VISIBLE_COLUMNS = ['name', 'actions'];

  const columns = [
    {
      key: 'id',
      label: 'ID',
    },
    {
      key: 'name',
      label: t('tower').toUpperCase(),
    },
    {
      key: 'actions',
      label: t('actions').toUpperCase(),
    },
  ];

  return { columns, INITIAL_VISIBLE_COLUMNS };
}
