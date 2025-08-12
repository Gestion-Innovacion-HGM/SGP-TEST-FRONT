import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

interface DataConsentState {
  dataConsent: boolean;
  setDataConsent: (dataConsent: boolean) => void;
}

/**
 * The store for the data consent state.
 *
 * The state is persisted using the `persist` middleware from `zustand/middleware`.
 * The state is stored in the `localStorage` under the key `data-consent`.
 *
 * The state has two properties:
 * - `dataConsent`: a boolean indicating whether the user has given consent to
 *   process their data.
 * - `setDataConsent`: a function that sets the `dataConsent` property to the
 *   given value.
 */
export const useDataConsentStore = create<DataConsentState>()(
  persist(
    (set) => ({
      /**
       * Whether the user has given consent to process their data.
       */
      dataConsent: false,
      /**
       * A function to set the `dataConsent` property to the given value.
       *
       * @param {boolean} dataConsent The new value for `dataConsent`.
       */
      setDataConsent: (dataConsent: boolean) => set({ dataConsent }),
    }),
    {
      /**
       * The key under which the state is stored in the `localStorage`.
       */
      name: 'data-consent',
      /**
       * The storage to use to persist the state.
       * In this case, `localStorage` is used.
       */
      storage: createJSONStorage(() => localStorage),
    }
  )
);
