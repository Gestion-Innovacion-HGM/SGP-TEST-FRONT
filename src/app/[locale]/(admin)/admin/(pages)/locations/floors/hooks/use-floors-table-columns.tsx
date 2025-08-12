import { useTranslations } from 'next-intl';

export default function useFloorsTableColumns() {
  const t = useTranslations('Admin.LocationsPage.FloorsTable.table');

  const INITIAL_VISIBLE_COLUMNS = ['name', 'actions'];

  const columns = [
    {
      key: 'id',
      label: 'ID',
    },
    {
      key: 'name',
      label: t('floor').toUpperCase(),
    },
    {
      key: 'actions',
      label: t('actions').toUpperCase(),
    },
  ];

  return { columns, INITIAL_VISIBLE_COLUMNS };
}
