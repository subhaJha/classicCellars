import { useEffect, useState } from "react";
import "../styles/loader.css";
import logo from "../assets/cclogo.png";

export default function Loader({ exit }) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    if (exit) return;
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.ceil(Math.random() * 6) + 2;
      });
    }, 90);
    return () => clearInterval(interval);
  }, [exit]);

  const displayPercent = Math.min(percent, 100);

  return (
    <div className={`loader-wrapper ${exit ? "exit" : ""}`}>
      {/* CURTAIN PANELS */}
      <div className="curtain-panel curtain-left" />
      <div className="curtain-panel curtain-right" />

      <div className={`loader-content ${exit ? "content-fade" : ""}`}>
        <div className="loader-logo-frame">
          <img src={logo} alt="Classic Cellars" className="loader-logo" />
        </div>

        <div className="loader-line-wrap">
          <span className="loader-line" />
        </div>

        <div className="loader-meta">
          <span className="loader-tagline">Share the Spirit of the East</span>
          <span className="loader-percent">{displayPercent}%</span>
        </div>
      </div>
    </div>
  );
}