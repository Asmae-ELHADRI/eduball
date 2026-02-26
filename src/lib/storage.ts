import { AppState, Production } from '../types';

const STORAGE_KEY = 'eduball_state';

const defaultState: AppState = {
    productions: [],
    anonymousMode: false,
    currentDrawnId: null,
};

export const storage = {
    saveState: (state: AppState) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    },

    loadState: (): AppState => {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return defaultState;
        try {
            return JSON.parse(saved);
        } catch (e) {
            console.error('Failed to parse state', e);
            return defaultState;
        }
    },

    clear: () => {
        localStorage.removeItem(STORAGE_KEY);
    }
};
