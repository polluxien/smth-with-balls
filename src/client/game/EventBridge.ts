// src/game/EventBridge.ts
import Phaser from 'phaser'

// Singleton event emitter shared between React and Phaser
export const eventBridge = new Phaser.Events.EventEmitter()

// Type-safe event names
export const GameEvents = {
  // React -> Phaser
  PAUSE_GAME: 'pause-game',
  RESUME_GAME: 'resume-game',
  RESTART_GAME: 'restart-game',
  UPDATE_SETTINGS: 'update-settings',

  // Phaser -> React
  SCORE_CHANGED: 'score-changed',
  HEALTH_CHANGED: 'health-changed',
  LEVEL_COMPLETE: 'level-complete',
  GAME_OVER: 'game-over',
  SCENE_READY: 'scene-ready',
} as const