import React, { useEffect, useRef, useState } from "react";

const useDebounce = (fn, delay) => {
  const timerRef = useRef(null);
  const controlleref = useRef(null);
	const cache  = useRef(new Map());
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const search = (...value) => {
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      console.log(value);
      if (value.join("").length == 0) {
        setData(null);
        return;
      }
      if (controlleref.current) {
        controlleref.current.abort();
      }
			if(cache.current.has(value.join(''))){
				setData(cache.current.get(value.join('')));
				return;
			}
      let controller = new AbortController();
      controlleref.current = controller;
      try {
        setLoading(true);
        let response = await fn(...value);
        setData(response);
				cache.current.set(value.join())
      } catch (e) {
        if (e.name !== "AbortError") setError(e);
      }
      setLoading(false);
    }, delay);
  };

  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      controlleref.current?.abort();
    };
  }, []);
  return { data, error, loading, search };
};

export default useDebounce;
