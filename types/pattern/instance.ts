class Settings {
    static instance: Settings;
    public readonly mode = 'dark';

    constructor(settings: Settings) {
    }

    static getInstance(): Settings {
        if (!Settings.instance) {
            Settings.instance
        }
        return Settings.instance;
    }
}