import { useId, useState } from "react";
import Modal from "../components/Modal";

const inital = {
  todo: [
    {
      id: 0,
      title: "eating",
    },
    {
      id: 1,
      title: "sleeping",
    },
  ],
  "in progress": [
    {
      id: 2,
      title: "PREP",
    },
    {
      id: 3,
      title: "VS COde",
    },
  ],
  completed: [
    {
      id: 4,
      title: "Round 1",
    },
  ],
};
const Form = ({ board,setBoard }) => {
      const id = useId();

  const [toAddColumn, setToAddColumn] = useState({
    title: "",
    type: "",
  });
  const onAdd = (e) => {
    e.preventDefault()
    let clone = { ...board };
    clone[toAddColumn.type].push({
      id: id,
      title: toAddColumn.title,
    });
    setBoard(clone);
  };
  
  const onChange = (e) => {
    const { name, value } = e.target;
    setToAddColumn((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  };

  return (
    <div>
      <form
        onSubmit={onAdd}
        style={{ display: "flex", flexDirection: "column", gap: "20px" }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={toAddColumn.title}
            onChange={onChange}
          />
        </div>
        <div>
          <label htmlFor="type">Options : </label>
          <select
            id="type"
            name="type"
            value={toAddColumn.type}
            onChange={onChange}
          >
            <option value="" disabled selected hidden>
              Select a option
            </option>
            {Object.keys(board).map((key) => (
              <option>{key}</option>
            ))}
          </select>
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};
const KanBan = () => {
  const [board, setBoard] = useState(inital);
  const [showModal, setShowModal] = useState(false);

  const [dragItem, setDragItem] = useState(null);
  const onDrop = (targetColumn, targetIndex) => {
    if (!dragItem) return;
    const { sourceColumn, sourceIndex } = dragItem;
    let boardClone = { ...board };
    let draggedItem = board[sourceColumn][sourceIndex];
    boardClone[sourceColumn].splice(sourceIndex, 1);
    boardClone[targetColumn].splice(targetIndex, 0, draggedItem);
    setBoard(boardClone);
    setDragItem(null);
  };

  return (
    <>
      <div style={{ float: "right" }}>
        <button
          onClick={() => {
            setShowModal(true);
          }}
        >
          Add
        </button>
      </div>

      <div style={{ display: "flex", gap: "30px" }}>
        {Object.entries(board).map(([columnName, tasks]) => {
          return (
            <div
              key={columnName}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(columnName, board[columnName].length)}
              style={{
                height: "300px",
                width: "300px",
                background: "lightBlue",
              }}
            >
              <strong>{columnName.toUpperCase()}</strong>
              {tasks.map((task, index) => {
                return (
                  <div
                    draggable
                    onDragStart={() =>
                      setDragItem({
                        sourceColumn: columnName,
                        sourceIndex: index,
                      })
                    }
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      onDrop(columnName, index);
                    }}
                    key={task.id}
                    style={{ margin: 10, background: "grey", padding: 10 }}
                  >
                    {task?.title}
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
      {showModal && (
        <Modal onClose={() => setShowModal(false)}>
          <Form board={board} setBoard={setBoard} />
        </Modal>
      )}
    </>
  );
};

export default KanBan;
