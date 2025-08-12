import { useTranslations } from 'next-intl';

export default function useFormUserInfoOptions() {
  const t = useTranslations('Admin.UsersPage.editForm.roles.options');

  const rolesOptions = [
    { key: 'SUPERUSUARIO', label: t('superuser') },
    { key: 'MODERADOR', label: t('moderator') },
    { key: 'COORDINADOR', label: t('coordinator') },
    { key: 'COLABORADOR', label: t('collaborator') },
  ];

  return {
    rolesOptions,
  };
}
