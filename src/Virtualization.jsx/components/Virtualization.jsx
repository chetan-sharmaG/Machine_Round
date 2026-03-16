import React, { useMemo, useState } from "react";

let CONTAINER_HEIGHT = 300;
let ITEM_HEIGHT = 50;
let BUFFER = 3;
let data = new Array(1000)
  .fill(null)
  .map((_, idx) => `This is Item No. ${idx + 1}`);
const Virtualization = () => {
  let [scrollTop, setScrollTop] = useState(0);
  let { sliced, startIndex, height } = useMemo(() => {
    let VISIBIBLE_COUNT = Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT);
    let height = data.length * ITEM_HEIGHT;
    let startIndex = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER);
    let endIndex = Math.min(height, VISIBIBLE_COUNT + startIndex + BUFFER * 2);
    let sliced = data.slice(startIndex, endIndex);
    return { sliced, startIndex, height };
  });
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        border: "1px solid",
        width: "150px",
        height: "300px",
        overflow: "hidden scroll",
      }}
      onScroll={(e)=>setScrollTop(e.currentTarget.scrollTop)}
    >
        <div style={{height:height,position:'relative'}} >

      {sliced   .map((obj,idx) => {
          return <span
        key={obj}
            style={{
                position:'absolute',
                padding:10,
                border:'1px solid',
                boxSizing:'border-box',
                height:ITEM_HEIGHT,
                top: (startIndex+idx)*ITEM_HEIGHT
            }}
        >{obj}</span>;
    })}
    </div>
    </div>
  );
};

export default Virtualization;
