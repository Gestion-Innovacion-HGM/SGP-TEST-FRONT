import { Button, Tooltip } from '@nextui-org/react';
import { IconFile } from '@tabler/icons-react';
import { useTranslations } from 'next-intl';

export default function DocumentItemHeader({
  name,
  format,
  createdAt,
}: {
  name: string;
  format?: string;
  createdAt?: string;
}) {
  const t = useTranslations('Admin.UsersPage.documents.document');

  return (
    <div className="flex items-center gap-3">
      <Button radius="md" color="default" isIconOnly isDisabled>
        <IconFile size={30} />
      </Button>
      <div className="flex flex-col">
        <p className="text-sm text-foreground-500">
          {createdAt && new Date(createdAt).toLocaleDateString()}
        </p>
        <Tooltip content={name}>
          <p className="text-lg font-semibold">{name.slice(0, 20)}...</p>
        </Tooltip>
        {format && (
          <p className="text-sm text-foreground-500">
            {t('format')}: {format}
          </p>
        )}
      </div>
    </div>
  );
}
