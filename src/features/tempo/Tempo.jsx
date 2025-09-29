import React, { useState, useEffect, useRef } from 'react';
import './Tempo.css';

function Tempo() {
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef(new Audio('/blip.wav'));
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isPlaying) {
      const intervalTime = 1000;

      intervalRef.current = setInterval(() => {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }, intervalTime);

    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);

  }, [isPlaying]);

  const handleToggleSound = () => {
    setIsPlaying(prevIsPlaying => !prevIsPlaying);
  };

  return (
    <div className="landing-container">
      <h1>Play your tempo</h1>
      <button onClick={handleToggleSound} className="sound-button">
        {isPlaying ? 'Stop' : 'Play'}
      </button>
    </div>
  );
}

export default Tempo;