import React, { useCallback, useEffect, useRef, useState } from "react";

const fetchAPIData = async (pageNo, limit, signal) => {
  let startIndex = pageNo * limit;
  let res = await fetch(
    `https://dummyjson.com/products?limit=${limit}&skip=${startIndex}`,
    {
      signal,
    },
  );
  let data = await res.json();
  return {
    data: data.products,
    hasMore: pageNo + limit < data.total,
  };
};
const InfiniteScroll = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageNo, setPageNo] = useState(0);
  const [limit,setLimit] = useState(10);
  const [hasMore, setHasMore] = useState(true);
  const observer = useRef();

  const triggerCall = async (p, l,signal) => {
    if(!hasMore) return;
    try {
      setLoading(true);
      let data = await fetchAPIData(p, l,signal);
      setData((prev) => [...prev, ...data?.data]);
      setHasMore(data.hasMore);
      setPageNo((prev)=>prev+1)
    } catch (e) {
      console.log(e);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    let controller = new AbortController()
    triggerCall(pageNo,limit,controller.signal);
    return ()=>{
        controller.abort()
    }
  }, []);
  const lastElementRef = useCallback(
    (node) => {
      if (loading) return;
      if (!hasMore) return;
      if (observer.current) {
        observer.current.disconnect();
      }
      observer.current = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && hasMore) {
          triggerCall(pageNo, limit);
        }
      });
      if (node) {
        observer.current.observe(node);
      }
    },
    [loading, hasMore],
  );

  return (
    <div>
      <div className="grid-container">
        
        {data && data.map((obj,idx) => {
          return (
            <div ref={idx === data.length-1?lastElementRef:undefined} key={obj.id} className="card">
              <img src={obj.images[0]} />
              <pre>{obj.title}</pre>
              <p>{obj.description}</p>
            </div>
          );
        })}
        {!hasMore && <h1>NO MORE DATA TO SHOW</h1>}
        {loading && <h1>Loading</h1>}
      </div>
    </div>
  );
};

export default InfiniteScroll;
