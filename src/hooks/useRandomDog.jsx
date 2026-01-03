import { useState, useCallback, useRef } from "react";

export const useFetch = (url) => {

  const [dog, setDog] = useState(null);
  const [loading, setLoading] = useState(false);
  const abortRef = useRef(null);

  const execute = useCallback(async () => {
    if (!url) return;

    setLoading(true);

    abortRef.current?.abort();
    abortRef.current = new AbortController();

    try {
      const res = await fetch(url, {
        signal: abortRef.current.signal
      });
      const json = await res.json();
            console.log(json.message);

      setDog(json.message);
    } catch (err) {
      if (err.name !== "AbortError") {
        console.error(err);
      }
    } finally {
      setLoading(false);
    }
  }, [url]);

  return { dog, loading, execute };
};
