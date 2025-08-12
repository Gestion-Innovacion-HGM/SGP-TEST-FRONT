import { Button, Input, useDisclosure } from '@nextui-org/react';
import toast from 'react-hot-toast';

import MyModal from '@/components/ui/my-modal';

import { handleDocumentStatus } from '../../actions';

export default function RejectModal({
  user,
  name,
  disclosureRejectModal,
}: {
  user: {
    userId: string;
    userEmail: string;
  };
  name: string;
  disclosureRejectModal: ReturnType<typeof useDisclosure>;
}) {
  return (
    <MyModal modalTitle="Rejection message" disclosure={disclosureRejectModal}>
      <form
        action={async (formData) => {
          const res = await handleDocumentStatus(
            user.userId,
            name,
            'RECHAZADO',
            formData.get('rejectionMessage')?.toString(),
            user.userEmail
          );
          disclosureRejectModal.onClose();

          if (res.type === 'success') {
            toast.success(res.message);
          } else {
            toast.error(res.message);
          }
        }}
        className="flex flex-col gap-5"
      >
        <Input
          name="rejectionMessage"
          type="text"
          label="Rejection message"
          placeholder="Rejection message"
        />
        <Button color="primary" type="submit">
          Save
        </Button>
      </form>
    </MyModal>
  );
}
