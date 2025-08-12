import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

// define the locales that the app supports
const locales = ['es', 'en'];

/**
 * This function is a wrapper around the `getRequestConfig` function from `next-intl`.
 * It is responsible for loading the translation messages for the given locale.
 *
 * The function takes a single argument, `locale`, which is the locale to load the translations for.
 *
 * The function first checks if the given locale is supported. If the locale is not supported, it calls the `notFound` function from `next/navigation` to return a 404 error.
 *
 * If the locale is supported, the function loads the translation messages from the file at `../messages/${locale}.json` using the `import` function. The `default` property of the imported module is used to extract the messages object from the import.
 *
 * The function then returns an object containing the loaded messages.
 *
 * @param {string} locale - The locale to load the translations for.
 * @returns {Promise<{messages: Record<string, string}>}}
 */
export default getRequestConfig(async ({ locale }) => {
  if (!locales.includes(locale as any)) notFound();

  return {
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
