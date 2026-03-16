import { useEffect, useState } from "react";
import "./Carousal.css";
const images = [
  "https://picsum.photos/id/1018/800/400",
  "https://picsum.photos/id/1015/800/400",
  "https://picsum.photos/id/1019/800/400",
];

export default function Carousel() {
      const [index, setIndex] = useState(0);
        const [isHovered,setIsHovered] = useState(false)
  useEffect(() => {
    if(isHovered) return;
    let timer = setInterval(
      () => setIndex((prev) => (prev + 1) % images.length),
      2000,
    );
    return () => {
      clearInterval(timer);
    };
  }, [index,isHovered]);

  return (
    <div className="carousel">
      <div
        className="carousel-tracker"
        style={{ transform: `translateX(-${index * 100}%)` }}
        onMouseEnter={()=>setIsHovered(true)}
        onMouseOut={()=>setIsHovered(false)}
      >
        {images.map((src) => {
          return <img key={src} alt="" src={src} />;
        })}
      </div>
      <div className="dot-container">
        {Array.from({ length: images.length }).map((_, idx) => {
          return (
            <span
              onClick={() => setIndex(idx)}
              className={["dot", idx === index ? "active" : ""].join(" ")}
              key={idx}
            ></span>
          );
        })}
      </div>
    </div>
  );
}
