import { useRef } from 'react';
import { toast } from 'react-toastify';

export default function useCharacterImport(
  onImport: (file: File) => Promise<boolean>,
) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ok = await onImport(file);
    if (ok) toast.success('Characters imported');
    e.target.value = '';
  };

  const openFileDialog = () => fileRef.current?.click();

  return { fileRef, handleImport, openFileDialog };
}
