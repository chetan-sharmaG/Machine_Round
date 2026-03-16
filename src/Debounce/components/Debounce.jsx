import React, { useState } from "react";
import useDebounce from "../hooks/useDebounce";

async function fetchAPISearch(params) {
  let res = await fetch(`https://dummyjson.com/products/search?q=${params}`);
  let data = await res.json();
  return data;
}

const Debounce = () => {
  const [text, setText] = useState("");
  const { data, search, loading, error } = useDebounce(fetchAPISearch, 300);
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
          search(e.target.value);
        }}
      />
      <ListView data={data} loading={loading} error={error} />
    </div>
  );
};

const ListView = ({ data, loading, error }) => {
    if(!data && !error) return null;
  return (
    <div
      style={{
        position: "absolute",
        top: "40px",
        width: "100%",
        maxHeight: "400px",
        border: "1px solid",
        display:'flex',
        flexDirection:'column',
        borderTop: "none",
        overflow:'clip scroll'
      }}
    >
      {loading && <span>Loading</span>}
      {data &&
        !loading &&
        data?.products.map((obj) => {
          return <span style={{padding:4,border:'1px solid'}}>{obj.title}</span>;
        })}
    </div>
  );
};
export default Debounce;
