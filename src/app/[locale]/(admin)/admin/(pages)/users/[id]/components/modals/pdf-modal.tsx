import { useDisclosure } from '@nextui-org/react';

import MyModal from '@/components/ui/my-modal';

export default function PdfModal({
  pdfData,
  showPdf,
  disclosurePdfViewer,
}: {
  pdfData: string;
  showPdf: boolean;
  disclosurePdfViewer: ReturnType<typeof useDisclosure>;
}) {
  return (
    <>
      {showPdf && (
        <MyModal modalTitle="Document" disclosure={disclosurePdfViewer}>
          <iframe
            title="pdf"
            src={pdfData}
            style={{ height: '1250px', width: '100%' }}
          ></iframe>
        </MyModal>
      )}
    </>
  );
}
