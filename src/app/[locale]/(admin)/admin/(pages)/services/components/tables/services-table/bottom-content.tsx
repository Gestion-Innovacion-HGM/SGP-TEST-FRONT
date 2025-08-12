import { Button, Pagination } from '@nextui-org/react';
import { useTranslations } from 'next-intl';

import useHandleTablesPagination from '@/hooks/use-handle-tables-pagination';

export default function BottomContent({ pages }: { pages: number }) {
  const { currentPage, createPageUrl } = useHandleTablesPagination();
  const t = useTranslations('Admin.tables');

  return (
    <div className="py-2 px-2 flex justify-between items-center">
      <Pagination
        isCompact
        showControls={
          pages === 0 || (pages === 1 && currentPage === 1) ? false : true
        }
        showShadow
        color="primary"
        page={currentPage}
        total={pages}
        onChange={(page) => {
          createPageUrl(page);
        }}
        isDisabled={pages === 0}
      />
      {pages > 0 && (
        <div className="hidden sm:flex w-[30%] justify-end gap-2">
          <Button
            isDisabled={currentPage === 1 || (pages === 1 && currentPage === 1)}
            size="sm"
            variant="flat"
            onPress={() => {
              createPageUrl(currentPage - 1);
            }}
          >
            {t('previousPage')}
          </Button>
          <Button
            isDisabled={
              currentPage === pages || (pages === 1 && currentPage === 1)
            }
            size="sm"
            variant="flat"
            onClick={() => {
              createPageUrl(currentPage + 1);
            }}
          >
            {t('nextPage')}
          </Button>
        </div>
      )}
    </div>
  );
}
