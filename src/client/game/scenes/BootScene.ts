// src/game/scenes/GameScene.ts
import Phaser from 'phaser'
import { eventBridge, GameEvents } from '../EventBridge'

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' })
  }

  create() {
    this.add.circle(400, 300, 52, 0xff4500)
    this.add.text(400, 220, 'Smth With Balls', {
      color: '#ffffff',
      fontFamily: 'Arial, sans-serif',
      fontSize: '32px',
    }).setOrigin(0.5)
    this.add.text(400, 374, 'Client is rendering', {
      color: '#d4d4d8',
      fontFamily: 'Arial, sans-serif',
      fontSize: '18px',
    }).setOrigin(0.5)

    // Listen for React events
    eventBridge.on(GameEvents.PAUSE_GAME, this.handlePause, this)
    eventBridge.on(GameEvents.RESTART_GAME, this.handleRestart, this)

    // Tell React the scene is ready
    eventBridge.emit(GameEvents.SCENE_READY, { scene: 'BootScene' })

    // Clean up listeners when scene shuts down
    this.events.on('shutdown', () => {
      eventBridge.off(GameEvents.PAUSE_GAME, this.handlePause, this)
      eventBridge.off(GameEvents.RESTART_GAME, this.handleRestart, this)
    })
  }

  private handlePause() {
    this.scene.pause()
  }

  private handleRestart() {
    this.scene.restart()
  }
}
