import { useState, useRef, useCallback, useEffect } from "react";
import "./Infinte.css";
const images = [
  "https://picsum.photos/id/1018/800/400",
  "https://picsum.photos/id/1015/800/400",
  "https://picsum.photos/id/1019/800/400",
];

export default function InfiniteCarousel({ autoPlayMs = 3000 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = images.length;

  // ✅ Infinite looping with modulo
  const prev = useCallback(
    () => setIndex(i => (i - 1 + total) % total),
    [total]
  );
  const next = useCallback(
    () => setIndex(i => (i + 1) % total),
    [total]
  );

  // ✅ Auto-play with cleanup
  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, autoPlayMs);
    return () => clearInterval(id); // cleanup prevents memory leak
  }, [paused, next, autoPlayMs]);

  // ✅ Keyboard navigation
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [prev, next]);
  return (
    <div className="carousel"
     onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-label="Image carousel"
    >
      <div className="carosel-track" style={{
        transform:`translateX(-${index*100}%)`
      }}>
        {images.map((src) => {
          return <img src={src} className="carousal-image" alt="" key={src} />;
        })}
      </div>
      <button tabIndex={-1} className="carousel-btn left" onClick={prev}  aria-label="Previous">
        ‹
      </button>
      <button tabIndex={-1} className="carousel-btn right" onClick={next} aria-label="Next">
        ›
      </button>
      <div className="dots">
        {Array.from({ length: images.length }).map((_, idx) => {
          return (
            <span
                role="tab"
                tabIndex={-1}
                key={idx}
                aria-selected={idx === index}
              className={["dot", index === idx ? "active-image" : ""].join(" ")}
              onClick={() => setIndex(idx)}
            />
          );
        })}
      </div>
    </div>
  );
}
