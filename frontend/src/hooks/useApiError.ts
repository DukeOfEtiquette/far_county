import { useEffect } from 'react';
import { toast } from 'react-toastify';

export default function useApiError(error: unknown, message: string) {
  useEffect(() => {
    if (error) {
      toast.error(message);
      console.error(error);
    }
  }, [error, message]);
}
