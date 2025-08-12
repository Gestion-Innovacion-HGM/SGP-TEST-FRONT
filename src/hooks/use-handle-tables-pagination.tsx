import { usePathname, useRouter, useSearchParams } from 'next/navigation';

/**
 * Hook to handle the pagination in tables.
 *
 * @returns an object with two properties, `createPageUrl` and `currentPage`.
 * `createPageUrl` is a function that takes a page number as argument and returns
 * the URL of the page with the new page number. `currentPage` is the current page
 * number as a number.
 */
export default function useHandleTablesPagination() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const currentPage = Number(searchParams.get('page') || 1);
  const { replace } = useRouter();

  /**
   * Function to create the URL of the page with the given page number.
   *
   * @param page - the page number to set in the URL
   * @returns the URL of the page with the new page number
   */
  const createPageUrl = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('page', page.toString());

    return replace(`${pathname}?${params.toString()}`);
  };

  return {
    createPageUrl,
    currentPage,
  };
}
