import React, { useEffect, useState } from "react";
import useDebounce from "../hooks/useDebounce";
import useDebounceCopy from "../hooks/useDebounce";

async function fetchAPISearch(params, signal) {
  let res = await fetch(`https://dummyjson.com/products/search?q=${params}`, {
    signal: signal,
  });
  let data = await res.json();
  return data;
}

const DebounceCopy = () => {
  const [text, setText] = useState("");
  const value = useDebounceCopy(text, 300);
  const [data, setData] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  useEffect(() => {
    if (!value) return;
    let controller = new AbortController();
    setLoading(true);
    fetchAPISearch(value, controller.signal)
      .then((data) => setData(data))
      .catch((e) => {
        if (e.name !== "AbortError") {
          setError(e);
        }
      })
      .finally(() => setLoading(false));
    return () => {
      controller.abort();
    };
  }, [value]);
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: 200,
        margin: "auto",
        position: "relative",
      }}
    >
      <input
        style={{ height: 40 }}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
        }}
      />
      <ListView data={data} loading={loading} error={error} />
    </div>
  );
};

const ListView = ({ data, loading, error }) => {
  if (!data && !error) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: "40px",
        width: "100%",
        maxHeight: "400px",
        border: "1px solid",
        display: "flex",
        flexDirection: "column",
        borderTop: "none",
        overflow: "clip scroll",
      }}
    >
      {loading && <span>Loading</span>}
      {data &&
        !loading &&
        data?.products.map((obj) => {
          return (
            <span style={{ padding: 4, border: "1px solid" }}>{obj.title}</span>
          );
        })}
    </div>
  );
};
export default DebounceCopy;
