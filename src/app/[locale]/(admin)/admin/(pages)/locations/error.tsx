'use client';

import { Button } from '@nextui-org/react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col gap-5 w-full h-full items-center">
      <h2 className="text-3xl font-bold">Something went wrong!</h2>
      <Button
        onClick={
          // Attempt to recover by trying to re-render the segment
          () => reset()
        }
        color="danger"
      >
        Try again
      </Button>
    </div>
  );
}
