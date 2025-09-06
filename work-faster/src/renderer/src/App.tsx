
import React, {useState, useEffect} from 'react';
//import Logo from './assets/logo.svg'
import './assets/App.css';

import playImg from "./assets/play.png";
import resetImg from "./assets/reset.png";
import workBtnClicked from "./assets/work-clicked.png";
import workBtn from "./assets/work.png";
import breakBtnClicked from "./assets/break-clicked.png";
import breakBtn from "./assets/break.png";
import idleGif from "./assets/idle.gif";
import workGif from "./assets/work.gif";
import breakGif from "./assets/break.gif";
import meowSound from "./assets/meow.mp3";
import closeBtn from "./assets/close.png";
import backgroundBlue from "./assets/background-blue.png";

function App(): React.JSX.Element {
  //const ipcHandle = (): void => window.electron.ipcRenderer.send('ping')

  const [timeLeft, setTimeLeft]=useState(25*60);
  const [isRunning, setIsRunning]= useState(false);
  const [breakButtonImage, setBreakButtonImage] = useState(breakBtn);
  const [workButtonImage, setWorkButtonImage] = useState(workBtn);
  const [isBreak, setIsBreak] = useState(false);
  const [encouragement, setEncouragement] = useState("");
  const [gifImage, setGifImage] = useState(idleGif);
  const [image, setImage] = useState(playImg);
  const meowAudio = new Audio(meowSound);

  const cheerMessages = [
    "You Can Do It!",
    "Keep Going!",
    "You're Doing Great!",
    "Stay Focused!",
    "Almost There!",
    "You've Got This!",
    "You're Amazing!"
  ];

  const breakMessages = [
    "Stay Hydrated!",
    "Snacks, Maybe?",
    "Take a Deep Breath!",
    "Stretch your legs!",
    "Relax your eyes!",
    "Play with King and Angel!"
  ];
  //Encouragement message updater
  useEffect(() => {
    let messageInterval: NodeJS.Timeout;

    if (isRunning) {
      const messages = isBreak ? breakMessages : cheerMessages;
      setEncouragement(messages[0]); // set first message initially
      let index =1

      messageInterval = setInterval(()=> {
        setEncouragement(messages[index]);
        index = (index + 1) % messages.length;
      }, 4000) //every 4 seconds
    } else {
      setEncouragement("");
    }
    return () => clearInterval(messageInterval);
  }, [isRunning, isBreak]);

  //Countdown Timer
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      timer=setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    }
    return() => clearInterval(timer);
  }, [isRunning, timeLeft]);

  //set initial switch mode to false
  useEffect(() => {
    switchMode(false);
  }, []);

  //meow sound
  useEffect(() => {
    if (timeLeft === 0 && isRunning) {
      meowAudio.play().catch(err => {
        console.error("Audio play failed:", err);
      });
      setIsRunning(false); //optional: auto stop the timer
      setImage(playImg); //Reset to play button
      setGifImage(idleGif); //Reset to idle gif
      setTimeLeft(isBreak ? 5 * 60 : 25 * 60);
    }
  }, [timeLeft]);

  const formatTime = (seconds: number): string => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');

    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const switchMode = (breakMode: boolean) => {
    setIsBreak(breakMode);
    setIsRunning(false);
    setBreakButtonImage(breakMode ? breakBtnClicked : breakBtn);
    setWorkButtonImage(breakMode ? workBtn : workBtnClicked);
    setTimeLeft(breakMode ? 5 * 60 : 25 * 60);
    setGifImage(idleGif);
  }

  const handleClick = () => {
    if (!isRunning) {
      setIsRunning(true);
      setGifImage(isBreak ? breakGif : workGif);
      setImage(resetImg);
    }
    else{
      setIsRunning(false);
      setTimeLeft(isBreak ? 5 * 60 : 25 * 60);
      setGifImage(idleGif);
      setImage(playImg);
    }
  }

  const handleCloseClick = () => {
    if (window.electronAPI && typeof window.electronAPI.closeApp === 'function') {
      window.electronAPI.closeApp();
    } else {
      console.warn("Electron API is not available");
      // Provide a fallback for development in browser
    if (process.env.NODE_ENV === 'development') {
      alert("Close button clicked - would close app in Electron");
    }
  }
}

  const containerClass = `home-container ${isRunning ? "background-green" : ""}`;

  return (
    <>
      <div className="home-container" style={{ backgroundImage: `url(${backgroundBlue})` }}>
        <div className={containerClass} style={{position: 'relative'}}>
        <div className="draggable-area" style={{display: 'flex', alignItems: 'center', justifyContent: 'flex-end'}}>
          <button className="close-button no-drag" onClick={handleCloseClick}>
            <img src={closeBtn} alt = "Close" />
          </button>
        </div>

        <div className="home-content">
          <div className="home-controls">
            <button className="image-button" onClick={ () => switchMode(false) }>
              <img src={workButtonImage} alt="Work" />
            </button>
            <button className="image-button" onClick={ () => switchMode(true) }>
              <img src={breakButtonImage} alt="Break" />
            </button>
          </div>

          <p className={`encouragement-text ${!isRunning ? "hidden" : ""}`}>
            {encouragement}
          </p>

          <h1 className="home-timer">{formatTime(timeLeft)}</h1>
          <img src={gifImage} alt="Timer Status" className="gif-image" />
          <button className="home-button" onClick={handleClick}>
            <img src={image} alt="Button Icon"/>
          </button>

        </div>
      </div>
    </div>
    </>
  )
}

export default App
