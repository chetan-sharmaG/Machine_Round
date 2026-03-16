import React from "react";
import useThrottle from "../hooks/useThrottle";

async function fetchAPISearch(params) {
  let res = await fetch(`https://dummyjson.com/products/search?q=${params}`);
  let data = await res.json();
  return data;
}
const Throttle = () => {
  const { data, throttleClick } = useThrottle(fetchAPISearch, 10000);
  return (
    <div>
      <button onClick={(e) => throttleClick("polish")}>
        API CALL (Ex throttle)
      </button>
      {data && data?.products.map((obj)=>{
        return <h3>{obj.title}</h3>
      })}
    </div>
  );
};

export default Throttle;
