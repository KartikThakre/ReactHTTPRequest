import { useState, useEffect } from 'react';

export default function ProgressBar({ timer }) {
  const [remainingTime, setRemainingTime] = useState(timer);

  //? setInterval: Executes a function or a piece of code repeatedly at specified intervals (in milliseconds) until it is stopped. It’s useful for things like periodic updates, animations, or repeatedly checking some condition.

  useEffect(() => {
    const interval = setInterval(() => {
      setRemainingTime((prevTime) => prevTime - 10);
    },10);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <progress value={remainingTime} max={timer} />;
}
