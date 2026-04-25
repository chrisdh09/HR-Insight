import { useState, useEffect } from 'react';
import { getAIHRInsights } from '../lib/groq';

export function useAIInsights() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<any>(null);

  useEffect(() => {
    let isMounted = true;
    async function fetchData() {
      try {
        setLoading(true);
        const result = await getAIHRInsights();
        if (isMounted) {
          setData(result);
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError(err);
          setLoading(false);
        }
      }
    }

    // Only run if not already loaded or on manual refresh
    fetchData();

    return () => {
      isMounted = false;
    };
  }, []);

  const refresh = async () => {
    setLoading(true);
    const result = await getAIHRInsights();
    setData(result);
    setLoading(false);
  };

  return { data, loading, error, refresh };
}
