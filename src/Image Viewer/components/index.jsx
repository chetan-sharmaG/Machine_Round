import { useState, useRef } from "react";

const IMAGE_URL =
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=800";

function clamp(val, minVal, maxVal) {
  return Math.min(Math.max(val, minVal), maxVal);
}
export default function Viewer() {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const start = useRef({ x: 0, y: 0 });
  const panStart = useRef({ x: 0, y: 0 });
  const containerRef = useRef();
  const imageRef = useRef();
  const onWheel = (e) => {
    e.preventDefault();

    setZoom((prev) => {
      let scale = prev + (e.deltaY < 0 ? 0.1 : -0.1);
      return Math.min(Math.max(scale, 0.5), 5);
    });
  };

  const onMouseMove = (e) => {
    const dx = e.clientX - start.current.x;
    const dy = e.clientY - start.current.y;
    let newX = panStart.current.x + dx;
    let newY = panStart.current.y + dy;

    const container = containerRef.current.getBoundingClientRect();
    const image = imageRef.current.getBoundingClientRect();

    const zoomWidth = image.width ;
    const zoomHeight = image.height;

    const maxX = Math.max((zoomWidth - container.width)/2,0)
    const maxY = Math.max((zoomHeight - container.height)/2,0)
    newX = clamp(newX, -maxX, maxX);
  newY = clamp(newY, -maxY, maxY);
    setPan({
      x: newX,
      y: newY,
    });
  };

  const onMouseUp = () => {
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
  };
  const onMouseDown = (e) => {
    start.current = { x: e.clientX, y: e.clientY };
    panStart.current = pan;

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };
  return (
    <div
      className="container"
      style={{
        display: "flex",
        // flexDirection: "column",
        background: "black",
        height: "80vh",
        margin: "auto",
        maxWidth: 1000,
      }}
    >
      <div
        ref={containerRef}
        onWheel={onWheel}
        // onClick={() => setZoom((z) => Math.min(z + 0.1, 5))}
        onMouseDown={onMouseDown}
        style={{
          position: "relative",
          flex: 1,
          overflow: "hidden",
        }}
      >
        <img
          ref={imageRef}
          src={IMAGE_URL}
          draggable={false}
          style={{
            position: "absolute",
            transform: `translate(-50%,-50%) translate(${pan.x}px,${pan.y}px) scale(${zoom})`,
            transformOrigin: "center",
            top: "50%",
            transition: "transform 0.5s ease-out",
            left: "50%",
            maxHeight: "100%",
            // maxWidth: "80%",
            userSelect: "none",
            willChange: "transform",
          }}
        />
      </div>
      <div
        style={{
          padding: "10px 10px",
          display: "flex",
          position: "absolute",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        <button onClick={() => setZoom((z) => Math.min(z + 0.1, 5))}>
          Zoom in (+){" "}
        </button>
        <button onClick={() => setZoom((z) => Math.max(z - 0.1, 0.5))}>
          Zoom out (-)
        </button>
        <span style={{ color: "white" }}>{Math.trunc(zoom * 100)}%</span>
        <button
          onClick={() => {
            setPan({ x: 0, y: 0 });
            setZoom(1);
          }}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
