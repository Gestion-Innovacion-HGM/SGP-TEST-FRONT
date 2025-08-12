import { usePathname, useRouter, useSearchParams } from 'next/navigation';

/**
 * Hook to handle the change of rows per page in tables.
 *
 * @returns an object with an onRowsPerPageChange function that updates the URL
 * with the new value of rows per page and the page set to 1.
 */
export default function useChangeRowsPerPage() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const onRowsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('rowsperpage', e.target.value);
    params.set('page', '1');
    // replace the URL with the new value of rows per page and the page set to 1
    replace(`${pathname}?${params.toString()}`);
  };

  return {
    onRowsPerPageChange,
  };
}
