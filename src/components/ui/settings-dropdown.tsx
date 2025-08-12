import { useEffect, useState } from 'react';

import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownSection,
  DropdownTrigger,
} from '@nextui-org/react';
import { IconSettings } from '@tabler/icons-react';
import { NextIntlClientProvider, useLocale, useTranslations } from 'next-intl';
import { useTheme } from 'next-themes';

import LocaleSwitcher from './locale-switcher';

export default function SettingsDropdown({
  collapsed,
}: {
  collapsed: boolean;
}) {
  const locale = useLocale();

  const [mounted, setMounted] = useState(false);

  const t = useTranslations('Sidebar.settingsDropdown');
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleThemeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTheme(e.target.value);
  };

  return (
    <Dropdown
      showArrow
      radius="sm"
      classNames={{
        base: 'before:bg-default-200',
        content: 'p-0 border-small border-divider bg-background',
      }}
      placement={`${collapsed ? 'top' : 'right'}`}
    >
      <DropdownTrigger>
        <Button variant="flat" size="sm" disableRipple isIconOnly>
          <IconSettings size={20} />
        </Button>
      </DropdownTrigger>
      <DropdownMenu
        className="p-3"
        itemClasses={{
          base: [
            'rounded-md',
            'text-default-500',
            'transition-opacity',
            'data-[hover=true]:text-foreground',
            'data-[hover=true]:bg-default-100',
            'dark:data-[hover=true]:bg-default-50',
            'data-[selectable=true]:focus:bg-default-50',
            'data-[pressed=true]:opacity-70',
            'data-[focus-visible=true]:ring-default-500',
          ],
        }}
      >
        <DropdownSection showDivider>
          <DropdownItem
            isReadOnly
            key="theme"
            className="cursor-default"
            endContent={
              <select
                className="z-10 outline-none w-16 py-0.5 rounded-md text-tiny group-data-[hover=true]:border-default-500 border-small border-default-300 dark:border-default-200 bg-transparent text-default-500"
                id="theme"
                name="theme"
                value={theme}
                onChange={handleThemeChange}
              >
                <option value="dark">{t('theme.dark')}</option>
                <option value="light">{t('theme.light')}</option>
              </select>
            }
          >
            {t('theme.title')}
          </DropdownItem>
        </DropdownSection>
        <DropdownSection>
          <DropdownItem
            isReadOnly
            key="language"
            className="cursor-default"
            endContent={
              <NextIntlClientProvider locale={locale}>
                <LocaleSwitcher />
              </NextIntlClientProvider>
            }
          >
            {t('language.title')}
          </DropdownItem>
        </DropdownSection>
      </DropdownMenu>
    </Dropdown>
  );
}
