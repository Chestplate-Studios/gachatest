export class SceneManager {
    constructor(app) {
        this.app = app;
        this.currentScene = null;
    }

    async changeScene(SceneClass, config = {}) {
        if (this.currentScene) {
            this.app.stage.removeChild(this.currentScene);
            this.currentScene.destroy({ children: true });
        }

        this.currentScene = new SceneClass(config);

        this.app.stage.addChild(this.currentScene);

        if (this.currentScene.initialize) {
            await this.currentScene.initialize();
        }
    }
}
