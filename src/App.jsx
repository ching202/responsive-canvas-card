import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const canvasRef = useRef(null);

  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  const isMobile = windowSize.width < 768;

  useEffect(() => {
    function handleResize() {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    window.addEventListener("resize", handleResize);
    handleResize();

    // I used an empty dependency array because this effect only needs to run once when the component mounts.
    // If I left it out completely, the event listener would be added again after every render.
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = isMobile ? "#38bdf8" : "#22c55e";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.font = "bold 28px Arial";
    ctx.textAlign = "center";
    ctx.fillText(isMobile ? "Mobile View" : "Desktop View", canvas.width / 2, 75);

    ctx.font = "18px Arial";
    ctx.fillText(`${windowSize.width}px x ${windowSize.height}px`, canvas.width / 2, 120);

    ctx.beginPath();
    ctx.arc(canvas.width / 2, 170, isMobile ? 30 : 45, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
    ctx.fill();
  }, [windowSize, isMobile]);

  return (
    <main className={isMobile ? "page mobile" : "page desktop"}>
      <section className="card">
        <div className="badge">{isMobile ? "Mobile" : "Desktop"}</div>

        <h1>Responsive Canvas Card</h1>
        <p className="subtitle">
          This card tracks the browser size using React useEffect.
        </p>

        <canvas
          ref={canvasRef}
          width={isMobile ? 300 : 520}
          height={230}
        ></canvas>

        <div className="stats">
          <div>
            <span>Width</span>
            <strong>{windowSize.width}px</strong>
          </div>

          <div>
            <span>Height</span>
            <strong>{windowSize.height}px</strong>
          </div>
        </div>

        <h2>{isMobile ? "Mobile Layout Active" : "Desktop Layout Active"}</h2>
      </section>
    </main>
  );
}

export default App;