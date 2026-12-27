import { Game } from './core/Game.js';

// Temporary starting configuration
const gameConfig = {
    width: 1280,
    height: 720,
    startingScene: 'battle'
};

const game = new Game(gameConfig);

await game.initialize();

console.log('Game initialized.');
console.log('Starting scene:', gameConfig.startingScene);
