import './index.css';

import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import GameCanvas from './components/GameCanvas';
import ScoreBoard from './components/ScoreBoard';
import PauseMenu from './components/PauseMenu';

export const App = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <>
      <h1 className="text-3xl font-bold text-center mt-4">Smth With Balls</h1>
      <div className="relative" style={{ width: 800, height: 600 }}>
        {/* Phaser canvas fills the container */}
        <GameCanvas width={800} height={600} />

        {/* React UI overlays on top */}
        <div className="absolute top-0 left-0 right-0 pointer-events-none">
          <ScoreBoard score={0} />
        </div>

        {/* Pause menu appears when paused */}
        {isPaused && (
          <div
            className="absolute inset-0 flex items-center justify-center
                          bg-black/50 pointer-events-auto"
          >
            <PauseMenu onResume={() => setIsPaused(false)} />
          </div>
        )}
      </div>
    </>
  );
};

const root = document.getElementById('root');

if (root) {
  createRoot(root).render(<App />);
}
