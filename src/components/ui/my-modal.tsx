import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from '@nextui-org/react';
import type { UseDisclosureReturn } from '@nextui-org/use-disclosure';

export default function MyModal({
  children,
  modalTitle,
  disclosure,
  hideCloseButton = false,
}: {
  children: React.ReactNode;
  modalTitle: string;
  disclosure: UseDisclosureReturn;
  hideCloseButton?: boolean;
}) {
  const { isOpen, onOpen, onOpenChange, onClose } = disclosure;

  return (
    <>
      <Modal
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        placement="top-center"
        scrollBehavior="inside"
        isDismissable={false}
        hideCloseButton={hideCloseButton}
      >
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                {modalTitle}
              </ModalHeader>
              <ModalBody>{children}</ModalBody>
              <ModalFooter></ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
