import React, { useState } from "react";

const initial = [
  {
    id: 0,
    text: "Eating",
  },
  {
    id: 1,
    text: "Sleeping",
  },
  {
    id: 4,
    text: "Coding",
  },
];
const ReOrderList = () => {
  const [board, setBoard] = useState(initial);
  const [droppedIndex, setDroppedIndex] = useState(null);

  const drop = (movedIndex) => {
    let boardClone = [...board];
    const movedItem = board[droppedIndex];
    boardClone.splice(droppedIndex, 1);
    boardClone.splice(movedIndex, 0, movedItem);
    setBoard(boardClone);
    setDroppedIndex(null);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        width: "100px",
      }}
    >
      {board.map((obj, index) => {
        return (
          <div
            key={obj.id}
            draggable
            onDragStart={() => {
              setDroppedIndex(index);
            }}
            onDragOver={(e) => {
              e.preventDefault();
            }}
            onDrop={() => drop(index)}
            style={{ background: "grey" }}
          >
            {obj.text}
          </div>
        );
      })}
    </div>
  );
};

export default ReOrderList;
