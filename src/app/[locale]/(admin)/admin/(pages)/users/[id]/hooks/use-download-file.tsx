import { useEffect, useState } from 'react';

import axios from 'axios';
import toast from 'react-hot-toast';

export default function useDownloadFile({
  userId,
  filename,
}: {
  userId: string;
  filename: string;
}) {
  const [pdfData, setPdfData] = useState('');

  useEffect(() => {
    const downloadFile = async () => {
      try {
        const response = await axios.post(
          `/api/download`,
          {
            userId,
            filename,
          },
          {
            responseType: 'arraybuffer',
          }
        );

        const blob = new Blob([response.data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        setPdfData(url);
      } catch (error) {
        //toast.error('Error al descargar el archivo');
        return;
      }
    };

    downloadFile();
  }, [userId, filename]);

  return {
    pdfData,
  };
}
