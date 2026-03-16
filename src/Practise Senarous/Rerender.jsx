import React, { useCallback, useContext, useEffect, useState } from "react";
import { AppContext } from "../context/Context";

const Rerender = () => {
  const [val, setVal] = useState(0);
  const {userName ,setUserName} = useContext(AppContext)
  console.log('userName',userName)
  useEffect(()=>{
    setVal(1)
  },[val])
  return (
    <div>
      {val}
      <button onClick={() => setUserName('sharma')}>ADD</button>
      {/* <Child  fn={dec}/> */}
    </div>
  );
};

const Child = React.memo(({fn}) => {
  console.log("rendered child");
  return <button onClick={fn}>Reduce</button>;
});
export default Rerender;
