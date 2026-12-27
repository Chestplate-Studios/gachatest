import * as PIXI from 'pixi.js';
import { SceneManager } from './SceneManager.js';

export class Game {
    constructor(config = {}) {
        this.config = config;
        this.app = new PIXI.Application();
        this.sceneManager = null;
    }

    async initialize() {
        await this.app.init({
            resizeTo: window,
            backgroundColor: 0x111111,
            antialias: true
        });

        document
            .getElementById('game-root')
            .appendChild(this.app.canvas);

        this.sceneManager = new SceneManager(this.app);
    }

    async startScene(SceneClass, config = {}) {
        await this.sceneManager.changeScene(SceneClass, config);
    }
}
