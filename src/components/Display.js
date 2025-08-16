// Display.jsx
import React, { useState, useEffect } from "react";
import { useGrid } from "../Context/GridContext";
import "./display.css";

export default function Display() {
  const { columns, setColumns } = useGrid();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function checkMobile() {
      setIsMobile(window.innerWidth <= 767); // Mobile breakpoint
    }
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Fix display columns to 2 on mobile
  const displayColumns = isMobile ? 2 : columns;

  return (
    <div className="switch-product-view" style={{ display: "flex", alignItems: "center" }}>
      <span className="spv-label" style={{ marginRight: "8px" }}>Display</span>

      <button
        className={`four-product-view ${displayColumns === 4 ? "active" : ""}`}
        onClick={() => !isMobile && setColumns(4)}
        disabled={isMobile}
      ></button>

      <button
        className={`three-product-view ${displayColumns === 3 ? "active" : ""}`}
        onClick={() => !isMobile && setColumns(3)}
        disabled={isMobile}
      ></button>

      <button
        className={`two-product-view ${displayColumns === 2 ? "active" : ""}`}
        onClick={() => !isMobile && setColumns(2)}
        disabled={isMobile}
      ></button>
    </div>
  );
}
