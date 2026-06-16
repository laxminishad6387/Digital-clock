import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(new Date());
  const [isRunning, setIsRunning] = useState(true);
  const [format24, setFormat24] = useState(false);

  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(new Date());
      }, 1000);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const stopClock = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
  };

  const startClock = () => {
    setIsRunning(true);
  };

  const formattedTime = format24
    ? time.toLocaleTimeString("en-GB")
    : time.toLocaleTimeString("en-US");

  return (
    <div className="container">
      <div className="clock-card">
        <h1>Digital Clock</h1>

        <h2>{formattedTime}</h2>

        <p>{time.toDateString()}</p>

        <div className="btn-group">
          <button onClick={startClock}>Start</button>
          <button onClick={stopClock}>Stop</button>
          <button onClick={() => setFormat24(!format24)}>
            {format24 ? "12 Hour" : "24 Hour"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;