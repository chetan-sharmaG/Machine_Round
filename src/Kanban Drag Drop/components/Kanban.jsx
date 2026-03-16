import React, { useState } from "react";

const initial = {
  todos: [
    {
      id: 1,
      name: "GYM",
    },
    {
      id: 2,
      name: "LUNCH",
    },
    {
      id: 3,
      name: "BACKEND",
    },
  ],
  "in-progess": [
    {
      id: 4,
      name: "INTERVIEW PREP",
    },
  ],
  completed: [
    {
      id: 5,
      name: "Breakfast",
    },
    {
      id: 6,
      name: "ROUND 1",
    },
  ],
};
const KanbanBoard = () => {
  const [board, setBoard] = useState(initial);
  const [dragItem, setDragItem] = useState(null);

  const onDrop =(dropColumn)=>{
    if(!dragItem) return;
    let updatedBoard = {...board};

    updatedBoard[dragItem.key] = updatedBoard[dragItem.key].filter((obj)=>obj.id !== dragItem.obj.id);

    updatedBoard[dropColumn] = [...updatedBoard[dropColumn],dragItem.obj];
    setBoard(updatedBoard);
    setDragItem(null)

  }
  return (
    <div style={{ display: "flex", gap: "30px", margin: "auto" }}>
      {Object.entries(board).map(([key, value]) => {
        return (
          <div
            key={key}
           
            style={{ background: "grey", width: "300px", height: "500px" }}
          >
            <pre style={{ textAlign: "center" }}>{key.toUpperCase()}</pre>
            <div
              style={{ border: "1px solid", height: "1px", width: "100%" }}
            />
            {value.map((obj) => {
              return (
                <div
                  draggable
                  key={obj.id} onDragOver={(e) => {e.preventDefault()}}
            onDrop={() => onDrop(key)}
                  onDragStart={() => setDragItem({obj,key})}
                  style={{
                    padding: 10,
                    margin: 10,
                    background: "lightBlue",
                    cursor: "grab",
                  }}
                >
                  {obj.name}
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export default KanbanBoard;
