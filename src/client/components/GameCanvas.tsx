// src/components/GameCanvas.tsx
import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { gameConfig } from '../game/config';

interface GameCanvasProps {
  width?: number;
  height?: number;
  onGameReady?: (game: Phaser.Game) => void;
}

export default function GameCanvas({
  width = 800,
  height = 600,
  onGameReady,
}: GameCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    // Guard against double-invocation in React strict mode
    if (gameRef.current) return;

    const config: Phaser.Types.Core.GameConfig = {
      ...gameConfig,
      width,
      height,
      parent: containerRef.current!,
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    if (onGameReady) {
      onGameReady(game);
    }

    // Cleanup on unmount
    return () => {
      game.destroy(true);
      gameRef.current = null;
    };
  }, []); // Empty dependency array: run once on mount

  return (
    <div ref={containerRef} style={{ width, height }} className="mx-auto" />
  );
}
