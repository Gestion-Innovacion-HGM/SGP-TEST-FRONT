'use client';

import { Badge, Button } from '@nextui-org/react';
import { IconBellFilled } from '@tabler/icons-react';
import { useRouter } from 'next/navigation';

export default function NotificationButton() {
  const { push } = useRouter();
  return (
    <Badge content="99+" shape="circle" color="danger" size="sm">
      <Button
        radius="full"
        isIconOnly
        aria-label="more than 99 notifications"
        variant="light"
        onPress={() => {
          push(`/notifications`);
        }}
      >
        <IconBellFilled />
      </Button>
    </Badge>
  );
}
