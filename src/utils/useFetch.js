import { useCallback, useEffect, useState } from 'react';

const SLOW_AFTER_MS = 4000;

// Fetches JSON and reports loading, slow, error and success, with a retry.
// `parse` must be a stable function (defined outside the component).
const useFetch = (url, parse) => {
  const [state, setState] = useState({ status: 'loading', data: null });
  const [slow, setSlow] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setState({ status: 'loading', data: null });
    setSlow(false);
    const slowTimer = setTimeout(() => setSlow(true), SLOW_AFTER_MS);

    const load = async () => {
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = parse(await response.json());
        if (!controller.signal.aborted) setState({ status: 'success', data });
      } catch (error) {
        if (controller.signal.aborted) return;
        console.error(`Could not load ${url}`, error);
        setState({ status: 'error', data: null });
      } finally {
        clearTimeout(slowTimer);
      }
    };
    load();

    return () => {
      controller.abort();
      clearTimeout(slowTimer);
    };
  }, [url, parse, attempt]);

  const retry = useCallback(() => setAttempt((count) => count + 1), []);
  return { ...state, slow, retry };
};

export default useFetch;
