'use client';

import { useEffect } from 'react';

import { Button, useDisclosure } from '@nextui-org/react';
import { signOut } from 'next-auth/react';

import MyModal from '@/components/ui/my-modal';
import { useDataConsentStore } from '@/store/data-consent';

export default function DataConsentModal() {
  const dataConsent = useDataConsentStore((state) => state.dataConsent);
  const setDataConsent = useDataConsentStore((state) => state.setDataConsent);
  const disclosure = useDisclosure();

  const handleDataConsent = async (option: boolean) => {
    if (!option) {
      return await signOut();
    }
    setDataConsent(option);
    disclosure.onClose();
  };

  useEffect(() => {
    if (!dataConsent) {
      disclosure.onOpen();
    }
  }, [dataConsent]);

  return (
    <MyModal
      modalTitle={'Aviso de Tratamiento de Datos'}
      disclosure={disclosure}
      hideCloseButton
    >
      <p>
        Por favor, acepta nuestro aviso de tratamiento de datos para continuar.
      </p>
      <div className="flex items-center gap-2 mt-5">
        <Button
          onPress={() => handleDataConsent(true)}
          color="primary"
          fullWidth
        >
          Aceptar
        </Button>
        <Button
          onPress={() => handleDataConsent(false)}
          color="danger"
          variant="light"
        >
          Rechazar
        </Button>
      </div>
    </MyModal>
  );
}
