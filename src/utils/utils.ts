/**
 * Capitalize the first letter of the given string.
 *
 * @param str The string to capitalize.
 * @returns The capitalized string.
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

/**
 * Parse the given search params and return an object with the specified keys.
 *
 * @param searchParams The search params to parse.
 * @param keys The keys to parse from the search params.
 * @returns An object with the parsed search params.
 */
export const parseSearchParams = <T extends Record<string, any>>(
  searchParams: { [key: string]: string | string[] | undefined },
  keys: string[]
): { [key: string]: any } => {
  const result: { [key: string]: any } = {};

  // Iterate over the given keys and parse the corresponding search param.
  keys.forEach((key) => {
    // Check if the search param is present and is a string.
    if (searchParams[key] && typeof searchParams[key] === 'string') {
      // If it is, add it to the result object.
      result[key] = searchParams[key];
    } else {
      // If not, set it to undefined.
      result[key] = undefined;
    }
  });

  return result;
};

/**
 * Calculates the age of the given birthdate in years.
 *
 * @param date The birthdate in the format "DD/MM/YYYY".
 * @returns The age of the person in years.
 */
export const yearsOld = (date: string): number => {
  // Get the current date.
  const today = new Date();

  // Parse the given birthdate.
  const birthdate = new Date(date);

  // Calculate the age in years.
  let years = today.getFullYear() - birthdate.getFullYear();

  // Check if the birthdate is in the same year but after the current month.
  const month = today.getMonth() - birthdate.getMonth();
  if (month < 0 || (month === 0 && today.getDate() < birthdate.getDate())) {
    // If it is, subtract 1 year from the age.
    years--;
  }

  return years;
};

/**
 * Dispatches a response to a form submission.
 *
 * @param {{
 *   pathname: string;
 *   type: "success" | "error";
 *   toast: any;
 *   params: URLSearchParams;
 *   redirect: (url: string) => void;
 *   message?: string;
 *   messages?: string | string[];
 * }} props The props object.
 */
export const formDispatchResponse = ({
  pathname,
  type,
  toast,
  params,
  redirect,
  message,
  messages,
}: {
  pathname: string;
  type: 'success' | 'error';
  toast: any;
  params: URLSearchParams;
  redirect: (url: string) => void;
  message?: string;
  messages?: string | string[];
}) => {
  // If the type is success, redirect the user to the path with the page param set to 1.
  if (type === 'success') {
    toast.success(message ?? '');
    params.set('page', '1');
    params.delete('name');
    params.delete('type');
    params.delete('category');
    params.delete('code');
    params.delete('costCenter');
    params.delete('firstName');
    params.delete('secondName');
    params.delete('surname');
    params.delete('secondSurname');
    params.delete('email');
    params.delete('idNumber');
    return redirect(`${pathname}?${params.toString()}`);
  } else if (type === 'error') {
    // If the type is error, show an error toast for each message in the messages array.
    if (messages instanceof Array) {
      return messages.forEach((message: string) => toast.error(message));
    } else {
      // If the messages prop is not an array, show a single error toast with the message.
      return toast.error(message ?? '');
    }
  }
};
