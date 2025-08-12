'use client';

import { Button } from '@nextui-org/react';
import { useFormStatus } from 'react-dom';

export default function SubmitButton({
  loadingText,
  defaultText,
}: {
  loadingText: string;
  defaultText: string;
}) {
  const { pending } = useFormStatus();
  return (
    <Button
      color="primary"
      isDisabled={pending}
      isLoading={pending}
      type="submit"
    >
      {pending ? loadingText : defaultText}
    </Button>
  );
}
