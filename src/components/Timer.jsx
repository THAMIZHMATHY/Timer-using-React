import { useState, useEffect } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(() => {
    const saved = localStorage.getItem("myTimer");
    return saved ? Number(saved) : 0;
  });
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let timeId;
    if (running) {
      console.log("Timer is running");
      timeId = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => {
      clearInterval(timeId);
      console.log("Timer is stopped");
    };
  }, [running]);

  // Save seconds whenever it changes
  useEffect(() => {
    localStorage.setItem("myTimer", seconds);
  }, [seconds]);

  return (
    <div
      style={{
        padding: "30px",
        textAlign: "center",
        background: "black",
        margin: "250px auto",
        fontFamily: "-apple-system",
        width: "400px",
        color: "aqua",
      }}
    >
      <h2>Timer</h2>
      <h1>{seconds}</h1>
      <div>
        <button
          onClick={() => {
            setRunning(true);
          }}
        >
          ▶️START
        </button>
        <button
          onClick={() => {
            setRunning(false);
          }}
        >
          ⏹️STOP
        </button>
        <button
          onClick={() => {
            setSeconds(0);
          }}
        >
          🔄RESET
        </button>
      </div>
    </div>
  );
};

export default Timer;
