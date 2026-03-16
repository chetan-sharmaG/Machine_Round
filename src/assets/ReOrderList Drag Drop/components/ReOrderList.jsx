import React, { useState } from "react";

const initialTask = [
  {
    id: 1,
    task: "React",
  },
  {
    id: 2,
    task: "Backend",
  },
  {
    id: 3,
    task: "JS",
  },
  {
    id: 4,
    task: "CSS",
  },
];
const ReOrderList = () => {
  const [task, setTask] = useState(initialTask);
  const [draggedIndex, setDraggedIndex] = useState(null);

  const onDrop = (dropIndex)=>{
    const copy = [...task];
    const draggedItem = task[draggedIndex];
    copy.splice(draggedIndex,1);
    copy.splice(dropIndex,0,draggedItem);
    setTask(copy)
    setDraggedIndex(null)
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {task.map((obj, idx) => {
        return (
          <div
            key={obj.id}
            draggable
            onDragStart={() => {setDraggedIndex(idx)}}
            onDragOver={(e) => {e.preventDefault()}}
            onDrop={() => onDrop(idx)}
            style={{
              padding: 10,
              background: "grey",
              width: "100px",
              cursor: "grab",
            }}
          >
            {obj.task}
          </div>
        );
      })}
    </div>
  );
};

export default ReOrderList;
