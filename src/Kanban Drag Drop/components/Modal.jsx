import React, { useEffect, useRef } from "react";
import "./Modal.css";
const Modal = ({ children, onClose }) => {
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

export default Modal;

const useClickOutside = (ref, callback) => {
  useEffect(() => {
    function clickDetect(e) {
      if (ref.current && !ref.current.contains(e.target)) {
        callback();
      }
    }

    document.addEventListener("mousedown", clickDetect);
    return () => {
      document.removeEventListener("mousedown", clickDetect);
    };
  }, []);

  return null;
};
