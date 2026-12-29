import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
    const [seconds, setSeconds] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    const timerRef = useRef(null);

    function startTimer() {
        if (timerRef.current !== null) return;

        timerRef.current = setInterval(() => {
            setSeconds(prevSeconds => prevSeconds + 1);
        }, 1000);

        setIsRunning(true);
    }

    function pauseTimer() {
        if (timerRef.current) {
            clearInterval(timerRef.current);
        }

        timerRef.current = null;

        setIsRunning(false);
    }

    function resetTimer() {
        if (timerRef.current) {
            clearInterval(timerRef.current);
        }
        timerRef.current = null;

        pauseTimer();
        setSeconds(0);
    }

    function formatTime(totalSeconds) {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor(totalSeconds / 60) % 60;
        const secs = totalSeconds % 60;

        return [hours, minutes, secs]
            .map(value => String(value).padStart(2, "0"))
            .join(":");
    }

    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    return (
        <div className="container">
            <h1>Study Session Timer</h1>

            <p className="subtitle">
                Stay focused. Track your progress.
            </p>

            <div className="timer">
                {formatTime(seconds)}
            </div>

            <p className="status">
                {isRunning
                    ? "Session in progress"
                    : seconds > 0
                        ? "Session paused"
                        : "Ready to start"}
            </p>

            <div className="controls">
                <button
                    className="start"
                    onClick={startTimer}
                    disabled={isRunning}
                >
                    Start
                </button>

                <button
                    className="pause"
                    onClick={pauseTimer}
                    disabled={!isRunning}
                >
                    Pause
                </button>

                <button
                    className="reset"
                    onClick={resetTimer}
                >
                    Reset
                </button>
            </div>
        </div>
    );
}

export default App;