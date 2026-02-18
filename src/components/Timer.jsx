import { useState, useEffect } from "react";
import "./Timer.css";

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
    <div className="timer-container">
      <h2>Timer</h2>
      <h1 className="time">{seconds}</h1>

      <div className="buttons">
        <button className="start" onClick={() => setRunning(true)}>
          ▶ START
        </button>

        <button className="stop" onClick={() => setRunning(false)}>
          ⏹ STOP
        </button>

        <button className="reset" onClick={() => setSeconds(0)}>
          🔄 RESET
        </button>
      </div>
    </div>
  );
};

export default Timer;
