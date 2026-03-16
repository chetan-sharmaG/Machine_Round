import React, { useEffect, useRef, useState } from "react";

const useThrottle = (fn, delay) => {
  const timerRef = useRef(null);
  const controllerRef = useRef(null);
  const fnRef = useRef(fn);
  const lastArgs = useRef(null);
  const [data, setData] = useState(null);
  const throttleClick = async (...value) => {
    if (timerRef.current) {
      return;
    }
    if (controllerRef.current) {
      lastArgs.current = value;
      controllerRef.current.abort();
    }

    let controller = new AbortController();
    controllerRef.current = controller;

    timerRef.current = setTimeout(() => {
      timerRef.current = null;
      if (lastArgs.current) {
        throttleClick(...lastArgs.current);
        lastArgs.current = null;
      }
    }, delay);
    try {
      let res = await fnRef.current(...value, controller.signal);
      setData(res);
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);
  useEffect(() => {
    return () => {
      clearTimeout(timerRef.current);
      controllerRef.current?.abort();
    };
  }, []);

  return { data, throttleClick };
};

export default useThrottle;
