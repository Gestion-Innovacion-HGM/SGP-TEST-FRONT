import { IconArrowBackUp } from '@tabler/icons-react';
import { getTranslations } from 'next-intl/server';
import Link from 'next/link';

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = await getTranslations('Admin');

  return (
    <>
      <Link className="flex gap-1 items-center text-blue-600" href={`/admin`}>
        <IconArrowBackUp /> {t('back')}
      </Link>
      {children}
    </>
  );
}
