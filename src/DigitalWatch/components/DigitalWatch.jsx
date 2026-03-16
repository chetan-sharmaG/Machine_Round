import React, { useEffect, useRef, useState } from "react";

const elapsedMs = (ms) => {
  let totalSeconds = Math.floor(ms / 1000);
  let hours = Math.floor(totalSeconds / 3600).toString().padStart(2,0);
  let minutes = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2,0);
  let seconds = (totalSeconds % 60).toString().padStart(2,0)
  let centis = Math.floor((ms % 1000) / 10).toString().padStart(2,0);
  return `${hours}:${minutes}:${seconds}:${centis}`;
};
const DigitalWatch = () => {
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);
  const startRef = useRef(0);
  const elapsedRef = useRef(0);
  useEffect(() => {
    if (!running) return;
    startRef.current = Date.now() - elapsedRef.current;
    let timer = setInterval(() => {
      let now = Date.now() - startRef.current;
      setMs(now);
      elapsedRef.current = now;
    }, 50);
    return ()=>{
        clearInterval(timer)
    }
  }, [running]);

  const reset = () => {
    setRunning(false);
    startRef.current = 0;
    elapsedRef.current = 0;
    setMs(0);
  };
  return (
    <div>
      <div>{elapsedMs(ms)}</div>
      <div>
        <button onClick={() => setRunning(!running)}>
          {running ? "Stop" : "Start"}
        </button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
};

export default DigitalWatch;
