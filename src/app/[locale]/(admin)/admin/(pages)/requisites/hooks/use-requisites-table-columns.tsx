import { useTranslations } from 'next-intl';

export default function useRequisitesTableColumns() {
  const t = useTranslations('Admin.RequisitesPage.table');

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

  return {
    INITIAL_VISIBLE_COLUMNS,
    columns,
  };
}
