import React, { useEffect, useMemo, useRef, useState } from "react";

const options = [10, 19, 50];
const fetchData = async (pageNo, limit, signal) => {
  let startIndex = pageNo * limit;
  let res = await fetch(
    `https://dummyjson.com/products?limit=${limit}&skip=${startIndex}`,
    {
      signal,
    },
  );
  return res.json();
};
const PaginationTable = ({ data }) => {
  const [limit, setLimit] = useState(10);
  const [tableData, setTableData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageNo, setPageNo] = useState(0);
  const cache = useRef(new Map());
  const paginatedData = async (pageNo, limit, signal) => {
    if (cache.current.has(`${pageNo}${limit}`)) {
      setTableData(cache.current.get(`${pageNo}${limit}`));
      return;
    }
    try {
      setLoading(true);
      let data = await fetchData(pageNo, limit, signal);
      console.log(data.products);
      setTableData(data.products);
      cache.current.set(`${pageNo}${limit}`, data.products);
    } catch (e) {
      console.log("error");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    let signal = new AbortController();
    paginatedData(pageNo, limit,signal.signal);
    return () => {
      signal.abort()
    };
  }, [pageNo, limit]);
  return (
    <div>
      {loading && <h1>Loading...</h1>}
      <table>
        <tbody>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
          {tableData.map((obj) => {
            return (
              <tr key={obj.id}>
                <td>{obj.title}</td>
                <td>{obj.description}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div
        style={{
          padding: 10,
          background: "none",
          display: "flex",
          gap: "10px",
        }}
      >
        <button onClick={() => setPageNo((prev) => prev + 1)}>next</button>
        <button
          disabled={pageNo == 0}
          onClick={() => setPageNo((prev) => prev - 1)}
        >
          prev
        </button>
        <select
          value={limit}
          onChange={(e) => {
            setPageNo(0);
            setLimit(Number(e.target.value));
          }}
        >
          {options.map((val) => {
            return (
              <option key={val} value={val}>
                {val}
              </option>
            );
          })}
        </select>
        <div style={{ justifySelf: "end" }}>Page No - {pageNo + 1}</div>
      </div>
    </div>
  );
};

export default PaginationTable;
