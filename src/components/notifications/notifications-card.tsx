import { Button, Card, CardBody, CardHeader } from '@nextui-org/react';
import { IconInfoCircle, IconX } from '@tabler/icons-react';

export default function NotificationsCard() {
  return (
    <Card className="flex flex-col p-4">
      <CardHeader className="flex justify-between gap-4 items-start">
        <IconInfoCircle className="w-6 h-6 text-gray-500" />
        <h4 className="text-lg font-semibold">System Update</h4>
        <Button className="text-gray-500" variant="ghost" isIconOnly>
          <IconX className="w-4 h-4" />
          <span className="sr-only">Dismiss</span>
        </Button>
      </CardHeader>
      <CardBody className="flex-1 flex flex-col gap-1">
        <p className="text-md text-gray-500">
          System will be updated at 2:00 AM.
        </p>
        <p className="text-xs text-gray-400">1 hour ago</p>
      </CardBody>
    </Card>
  );
}
