import { useEffect, useState } from "react";

export function useAsyncData<T>(load: () => Promise<T>) {
  const [data, setData] = useState<T>();
  const [error, setError] = useState<Error>();
  const [request, setRequest] = useState(0);

  useEffect(() => {
    let active = true;

    setError(undefined);
    load()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((reason: unknown) => {
        if (!active) return;
        setError(
          reason instanceof Error ? reason : new Error("Unable to load data."),
        );
      });

    return () => {
      active = false;
    };
  }, [load, request]);

  return {
    data,
    error,
    isLoading: !data && !error,
    retry: () => setRequest((current) => current + 1),
    setData,
  };
}
