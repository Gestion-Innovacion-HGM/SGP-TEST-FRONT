import { useTranslations } from 'next-intl';

export default function useGroupsTablecolumns() {
  const t = useTranslations('Admin.GroupsPage.table');

  const INITIAL_VISIBLE_COLUMNS = ['name', 'actions'];

  const columns = [
    {
      key: 'id',
      label: 'ID',
    },
    {
      key: 'name',
      label: t('name').toUpperCase(),
    },
    {
      key: 'actions',
      label: t('actions').toUpperCase(),
    },
  ];

  return { columns, INITIAL_VISIBLE_COLUMNS };
}
