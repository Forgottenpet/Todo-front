import { useCallback, useState } from 'react';

import { getApiErrorMessage } from '@/services';

export function useAsyncAction() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async <T>(action: () => Promise<T>) => {
    try {
      setError(null);
      setLoading(true);
      return await action();
    } catch (err) {
      setError(getApiErrorMessage(err));
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return { error, loading, run, setError };
}
