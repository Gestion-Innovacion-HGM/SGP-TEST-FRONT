import { Button, Input, Textarea } from '@nextui-org/react';

export default function SendNotificationForm() {
  return (
    <form className="flex flex-col gap-3">
      <Input type="text" label="Title" />
      <Textarea label="Message" />
      <Button color="primary">Send</Button>
    </form>
  );
}
