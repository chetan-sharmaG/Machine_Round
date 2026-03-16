import React, { useState } from "react";
import PaginationTable from "./Pagination/component/PaginationTable";
import InfiniteScroll from "./InfiniteScroll/components/InfiniteScroll";
import Virtualization from "./Virtualization.jsx/components/Virtualization";
import DigitalWatch from "./DigitalWatch/components/DigitalWatch";
import Debounce from "./Debounce/components/Debounce";
import Throttle from "./Throttle/components/Throttle";
import KanbanBoard from "./Kanban Drag Drop/components/Kanban";
import ReOrderList from "./List Order Drag & Drop/components/ReOrderList";
import KanBan from "./Kanban Drag Drop/practice/1203";
import DebounceCopy from "./Debounce/components/Debounce copy";
import Rerender from "./Practise Senarous/Rerender";
import { AppContext } from "./context/Context";
import Theme from "./Practise Senarous/ThemeConsole.jsx/Theme";
import Carousal from "./ImageCarousel/components/Carousal";
import Viewer from "./Image Viewer/components";
import InfiniteCarousel from "./ImageCarousel/components/InfiniteScroll";

const demoData = new Array(1000).fill(null).map((_, index) => {
  return {
    name: `UserName ${index}`,
    age: Math.random() * 1000,
  };
});

const App = () => {
  const [userName, setUserName] = useState("chetan");
  const [theme, setTheme] = useState("light");
  return (
    <AppContext.Provider value={{ userName, setUserName, theme }}>
        {/* <PaginationTable data={demoData}/> */}
        {/* <div>
    <h1>Infinite Scroll</h1>
      <InfiniteScroll/>
      </div> */}
        {/* <div>
        <Virtualization/>
      </div> */}
        {/* <div>
        <DigitalWatch/>
      </div> */}
        {/* <div>
        <Debounce/>
      </div> */}
        {/* <div>
        <DebounceCopy/>
      </div> */}
        {/* <div>
        <Throttle/>
      </div> */}
        {/* <div>
        <ReOrderList/>
      </div> */}
        {/* <div>
        <KanBan/>
      </div> */}
      {/* <div> */}
        <Viewer/>
      {/* </div> */}
      
    </AppContext.Provider>
  );
};

export default App;
