import {
  Combobox,
  ComboboxButton,
  ComboboxInput,
  ComboboxOption,
  ComboboxOptions,
  Label,
} from '@headlessui/react';
import { IconCheck, IconSelector } from '@tabler/icons-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLocale } from 'next-intl';

import { useHandleTablesSearch } from '@/hooks/use-handle-tables-search';

export default function AutocompleteSelector({
  label,
  param,
  data,
  selectedData,
  setSelectedData,
  multipleValues,
  index,
}: {
  label: string;
  param: string;
  data: any[];
  selectedData: any;
  setSelectedData?: (value: any, index: number) => void;
  multipleValues?: boolean;
  index?: number;
}) {
  const { handleSearch, deleteSearchParams } = useHandleTablesSearch();
  const locale = useLocale();

  return (
    <div className="relative w-full">
      <Combobox
        as={'div'}
        multiple={multipleValues}
        virtual={{ options: data }}
        value={selectedData}
        onChange={(value) =>
          setSelectedData && setSelectedData(value, index as number)
        }
        onClose={() => deleteSearchParams(param)}
        className={'w-full'}
      >
        {({ open }) => (
          <>
            <div className="relative">
              <Label className="absolute inset-y-0 top-[5px] left-3 text-foreground-600 text-xs">
                {label} <span className="text-red-500">*</span>
              </Label>
              <ComboboxInput
                displayValue={(data: any) =>
                  Array.isArray(data) ? data?.join(', ') : data?.toString()
                }
                onChange={(event) => handleSearch(param, event.target.value)}
                className="w-full rounded-xl pl-3 pr-10 pb-[10px] pt-6 dark:bg-[#27272A] bg-[#F4F4F5] text-sm placeholder:text-sm"
                placeholder={
                  locale === 'en'
                    ? 'Search and select...'
                    : 'Buscar y seleccionar...'
                }
                autoComplete="off"
                required
              />
              <ComboboxButton
                className="absolute inset-y-0 right-0 flex items-center pr-2 px-2"
                type="button"
              >
                <IconSelector
                  className="h-5 w-5 text-gray-400"
                  aria-hidden="true"
                />
              </ComboboxButton>
            </div>
            <AnimatePresence>
              {open && (
                <ComboboxOptions
                  className="absolute w-full z-50 mt-1 dark:bg-[#18181B] bg-white border border-default max-h-40 rounded-xl p-2 text-base overflow-auto sm:text-sm"
                  static
                  as={motion.div}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  onAnimationComplete={() => deleteSearchParams(param)}
                >
                  {({ option: data }) => (
                    <ComboboxOption
                      value={data}
                      className="w-full group relative cursor-pointer select-none py-2 pl-3 pr-9 data-[focus]:bg-foreground-200 light:data-[focus]:text-black dark:data-[focus]:text-white rounded-xl"
                    >
                      <span className="flex-1 text-small font-normal truncate">
                        {data}
                      </span>
                      <span className="absolute inset-y-0 right-0 hidden items-center pr-4 text-white group-data-[selected]:flex group-data-[focus]:text-white">
                        <IconCheck className="h-5 w-5" aria-hidden="true" />
                      </span>
                    </ComboboxOption>
                  )}
                </ComboboxOptions>
              )}
            </AnimatePresence>
          </>
        )}
      </Combobox>
    </div>
  );
}
