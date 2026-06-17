import { useEffect, useState } from "react";

export function useTimer(initialMinutes: number) {
  const [selectedMinutes, setSelectedMinutes] = useState(initialMinutes);
  const [remainingSeconds, setRemainingSeconds] = useState(initialMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(intervalId);
          setIsRunning(false);
          setIsComplete(true);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  function chooseMinutes(minutes: number) {
    setSelectedMinutes(minutes);
    setRemainingSeconds(minutes * 60);
    setIsRunning(false);
    setIsComplete(false);
  }

  function reset() {
    setRemainingSeconds(selectedMinutes * 60);
    setIsRunning(false);
    setIsComplete(false);
  }

  return {
    selectedMinutes,
    remainingSeconds,
    isRunning,
    isComplete,
    chooseMinutes,
    start: () => {
      if (remainingSeconds > 0) {
        setIsRunning(true);
        setIsComplete(false);
      }
    },
    pause: () => setIsRunning(false),
    reset,
  };
}
