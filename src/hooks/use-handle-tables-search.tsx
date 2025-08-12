import { useDisclosure } from '@nextui-org/react';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useDebouncedCallback } from 'use-debounce';

import { WAIT_INTERVAL_TO_SEARCH } from '@/utils/constants';

/**
 * Handles search in tables by setting the search term in the
 * URL search parameters. Also provides a function to delete
 * search parameters.
 *
 * @returns An object with the following properties:
 * - `handleSearch`: A function that sets the search term in the
 *   URL search parameters. It is debounced to prevent excessive
 *   requests.
 * - `searchParams`: The URL search parameters.
 * - `deleteSearchParams`: A function that deletes a search parameter.
 * - `pathname`: The current pathname.
 * - `params`: The URL search parameters as a URLSearchParams object.
 * - `disclosure`: A disclosure object to control the visibility of
 *   the search form.
 */
export function useHandleTablesSearch() {
  const disclosure = useDisclosure();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();
  const params = new URLSearchParams(searchParams.toString());

  /**
   * Handles search in tables by setting the search term in the
   * URL search parameters.
   *
   * @param {string} paramName The name of the search parameter.
   * @param {string} term The search term.
   */
  const handleSearch = useDebouncedCallback(
    (paramName: string, term: string) => {
      if (term) {
        // Delete the "page" parameter to go to the first page
        // when searching.
        params.delete('page');
        params.set(paramName, term);
      } else {
        // Delete the search parameter if the search term is empty.
        params.delete(paramName);
      }

      // Replace the URL with the new search parameters.
      replace(`${pathname}?${params.toString()}`);
    },
    WAIT_INTERVAL_TO_SEARCH
  );

  /**
   * Deletes a search parameter.
   *
   * @param {string} paramName The name of the search parameter to delete.
   */
  const deleteSearchParams = (paramName: string) => {
    params.delete(paramName);
    // Replace the URL with the new search parameters.
    replace(`${pathname}?${params.toString()}`);
  };

  return {
    handleSearch,
    searchParams,
    deleteSearchParams,
    pathname,
    params,
    disclosure,
  };
}
