import { useTranslations } from 'next-intl';

export default function useHiringsTableColumns() {
  const t = useTranslations('Admin.HiringsPage.table');

  const INITIAL_VISIBLE_COLUMNS = ['type', 'actions'];

  const columns = [
    {
      key: 'id',
      label: 'ID',
    },
    {
      key: 'type',
      label: t('name').toUpperCase(),
    },
    {
      key: 'actions',
      label: t('actions').toUpperCase(),
    },
  ];

  return { columns, INITIAL_VISIBLE_COLUMNS };
}
