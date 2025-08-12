import { useTranslations } from 'next-intl';

export default function useServicesTableColumns() {
  const t = useTranslations('Admin.ServicesPage.table');

  const INITIAL_VISIBLE_COLUMNS = ['category', 'name', 'actions'];

  const columns = [
    {
      key: 'id',
      label: 'ID',
    },
    {
      key: 'category',
      label: t('category').toUpperCase(),
    },
    {
      key: 'name',
      label: t('name').toUpperCase(),
    },
    {
      key: 'code',
      label: t('code').toUpperCase(),
    },
    {
      key: 'costCenter',
      label: t('costCenter').toUpperCase(),
    },
    {
      key: 'qualificationDistinctiveNumber',
      label: t('qualificationDistinctiveNumber').toUpperCase(),
    },
    {
      key: 'group',
      label: t('groupId').toUpperCase(),
    },
    {
      key: 'profiles',
      label: t('profileIds').toUpperCase(),
    },
    {
      key: 'locations',
      label: t('locations').toUpperCase(),
    },
    {
      key: 'requisites',
      label: t('requisiteIds').toUpperCase(),
    },
    {
      key: 'actions',
      label: t('actions').toUpperCase(),
    },
  ];

  return { columns, INITIAL_VISIBLE_COLUMNS };
}
