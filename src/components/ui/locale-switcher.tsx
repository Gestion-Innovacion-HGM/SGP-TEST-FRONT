import { useLocale } from 'next-intl';

import { Link, usePathname } from '../../navigation';

export default function LocaleSwitcher() {
  const locale = useLocale();
  const otherLocale = locale === 'en' ? 'es' : 'en';
  const pathname = usePathname();

  return (
    <Link
      className="p-1 border rounded-lg text-xs"
      href={pathname}
      locale={otherLocale}
    >
      {locale.toUpperCase()}
    </Link>
  );
}
