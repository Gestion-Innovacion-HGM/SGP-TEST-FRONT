import { useRef, useState } from 'react';

import toast from 'react-hot-toast';

import { editFile, uploadFile } from '../actions';

/**
 * Hook to handle the file upload to the server as an attachment to the user's document.
 *
 * @returns {{
 *   handleUploadAttachment: (event: React.ChangeEvent<HTMLInputElement>, documentName: string) => Promise<void>,
 *   handleEditAttachment: (event: React.ChangeEvent<HTMLInputElement>, documentName: string) => Promise<void>,
 *   handleOpenFileInput: () => void,
 *   hiddenFileInput: React.MutableRefObject<HTMLInputElement | null>,
 *   loading: boolean
 * }}
 */
export default function useUploadFile() {
  const hiddenFileInput = useRef<HTMLInputElement | null>(null);
  const [loading, setLoading] = useState(false);

  /**
   * Handles the upload of a new attachment to the server.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event - The event object from the file input change.
   * @param {string} documentName - The name of the document where the attachment will be uploaded.
   * @returns {Promise<void>} - A promise that resolves when the attachment is uploaded or an error occurs.
   */
  const handleUploadAttachment = async (
    event: React.ChangeEvent<HTMLInputElement>,
    documentName: string
  ) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      return toast.error('Por favor, seleccione un archivo.');
    }

    if (selectedFile.type !== 'application/pdf') {
      return toast.error('Sólo se aceptan archivos PDF.');
    }

    setLoading(true);
    toast.loading('Subiendo archivo...');

    try {
      const data = new FormData();
      data.append('file', selectedFile);
      data.append('documentName', documentName);

      const res = await uploadFile(data);

      if (res.type === 'error') {
        toast.dismiss();
        setLoading(false);
        return toast.error(res.message);
      } else {
        toast.dismiss();
        setLoading(false);
        return toast.success(res.message);
      }
    } catch (error) {
      toast.dismiss();
      setLoading(false);
      return toast.error('Error al subir el archivo.');
    }
  };

  /**
   * Handles the edit of an existing attachment to the server.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event - The event object from the file input change.
   * @param {string} documentName - The name of the document where the attachment will be uploaded.
   * @returns {Promise<void>} - A promise that resolves when the attachment is uploaded or an error occurs.
   */
  const handleEditAttachment = async (
    event: React.ChangeEvent<HTMLInputElement>,
    documentName: string
  ) => {
    const selectedFile = event.target.files?.[0];

    if (!selectedFile) {
      toast.error('Por favor, seleccione un archivo.');
      return;
    }

    if (selectedFile.type !== 'application/pdf') {
      toast.error('Sólo se aceptan archivos PDF.');
      return;
    }

    setLoading(true);
    toast.loading('Subiendo archivo...');

    try {
      const data = new FormData();
      data.append('file', selectedFile);
      data.append('documentName', documentName);

      const res = await editFile(data);

      if (res.type === 'error') {
        toast.dismiss();
        setLoading(false);
        toast.error(res.message);
      } else {
        toast.dismiss();
        setLoading(false);
        toast.success(res.message);
      }
    } catch (error) {
      toast.dismiss();
      setLoading(false);
      toast.error('Error al subir el archivo.');
    }
  };

  /**
   * Opens the file input to allow the user to select a file to upload.
   */
  const handleOpenFileInput = (): void => {
    if (hiddenFileInput.current) {
      (hiddenFileInput.current as HTMLInputElement).click();
    }
  };

  return {
    handleUploadAttachment,
    handleEditAttachment,
    handleOpenFileInput,
    hiddenFileInput,
    loading,
  };
}
