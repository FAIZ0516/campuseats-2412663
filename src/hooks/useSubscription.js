import { useEffect, useState } from "react";

export function useSubscription(subscribe, deps, initial = null) {
  const [data, setData] = useState(initial);
  const [loading, setLoading] = useState(true); // true until the first snapshot
  const [error, setError] = useState(null);

  useEffect(() => {
    if (deps.some((d) => d == null)) return;
    const unsubscribe = subscribe(
      ...deps,
      (value) => {
        setData(value);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );
    return unsubscribe;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}
