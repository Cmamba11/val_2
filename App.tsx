
import React, { useState, useEffect, useRef, useCallback } from 'react';
import FloatingHearts from './components/FloatingHearts';
import { generateValentinePoem } from './services/geminiService';
import { AppStep, Position } from './types';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.ASKING);
  const [noButtonPos, setNoButtonPos] = useState<Position>({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);
  const [noClickCount, setNoClickCount] = useState(0);
  const [poem, setPoem] = useState<string>("Loading a special message...");
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = useCallback(() => {
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 80;
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    setNoButtonPos({ x: randomX, y: randomY });
    setNoClickCount(prev => prev + 1);
    setYesScale(prev => prev + 0.15);
  }, []);

  useEffect(() => {
    if (step === AppStep.ACCEPTED) {
      generateValentinePoem().then(res => setPoem(res));
    }
  }, [step]);

  const handleYes = () => {
    setStep(AppStep.ACCEPTED);
  };

  const getNoButtonText = () => {
    const messages = [
      "No",
      "Are you sure?",
      "Pshh, really?",
      "Think again!",
      "You're making a mistake!",
      "Don't do this to me :(",
      "I'm fast as heck boy!",
      "Click the red one!",
      "I'm hiding!",
      "Still No? Ouch.",
      "Just say Yes already!",
    ];
    return messages[Math.min(noClickCount, messages.length - 1)];
  };

  const getGif = () => {
    if (noClickCount === 0) return "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmo0c2x0cmh3NXpueG94bTh2bmR4bTh2bmR4bTh2bmR4bTh2bmR4JnVwPWFwaV9mcmVlJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/c76IJLufpNwSULPk77/giphy.gif";
    if (noClickCount < 5) return "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMmdrZnh3YXJ6NmJ4bjZqeG16bXB0bXNiaTVjN25yeW56dG55bnZwayZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/L95W4wv8nnb9K/giphy.gif";
    return "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExbm5yNnc5dGh0ZHZyNXpueG94bTh2bmR4bTh2bmR4bTh2bmR4bTh2bmR4JnVwPWFwaV9mcmVlJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/OPU6wUKARAOztu6Sgk/giphy.gif";
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden select-none bg-pink-50">
      <FloatingHearts />

      {step === AppStep.ASKING ? (
        <div className="z-10 text-center flex flex-col items-center gap-6 max-w-md">
          <img 
            src={getGif()} 
            alt="Cute character" 
            className="w-48 h-48 rounded-2xl shadow-lg border-4 border-white mb-2 object-cover"
          />
          
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-red-600 font-romantic drop-shadow-sm leading-tight px-4">
              I don’t know where this is going but I’m with you every step of the way
            </h1>
            <h2 className="text-2xl md:text-3xl font-bold text-red-500 font-romantic animate-pulse">
              would you be my valentine?
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-4 min-h-[100px]">
            <button
              onClick={handleYes}
              style={{ transform: `scale(${yesScale})` }}
              className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded-full shadow-xl transition-all duration-200 active:scale-95 z-20"
            >
              YES! ❤️
            </button>

            <button
              ref={noBtnRef}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
              style={{
                position: noClickCount > 0 ? 'fixed' : 'relative',
                left: noClickCount > 0 ? noButtonPos.x : 'auto',
                top: noClickCount > 0 ? noButtonPos.y : 'auto',
              }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-3 px-8 rounded-full shadow-md transition-all duration-100 ease-out z-30"
            >
              {getNoButtonText()}
            </button>
          </div>
        </div>
      ) : (
        <div className="z-10 text-center flex flex-col items-center gap-8 max-w-lg animate-in fade-in zoom-in duration-700">
           <img 
            src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExYzh0czR1MXh0ZHZyNXpueG94bTh2bmR4bTh2bmR4bTh2bmR4bTh2bmR4JnVwPWFwaV9mcmVlJmVwPXYxX2ludGVybmFsX2dpZl9ieV9pZCZjdD1n/lTQF0ODLLJHzaOnMBu/giphy.gif" 
            alt="Happy dance" 
            className="w-64 h-64 rounded-3xl shadow-2xl border-4 border-white mb-4"
          />
          
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-bold text-red-600 font-romantic">
              Yay! I knew it! 💖
            </h2>
            <p className="text-xl text-red-400 italic font-medium px-4 whitespace-pre-wrap">
              "{poem}"
            </p>
          </div>

          <div className="mt-8 flex gap-4">
            <button 
              onClick={() => window.location.reload()}
              className="text-red-400 hover:text-red-600 underline text-sm"
            >
              Play again?
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
