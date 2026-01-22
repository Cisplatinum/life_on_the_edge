import { create } from 'zustand';
import { GameStats, GameState, Character, GameEvent } from './types';

interface GameStore {
    stats: GameStats;
    week: number;
    gameState: GameState;
    character: Character | null;
    history: string[];

    // Actions
    startGame: (character: Character) => void;
    nextWeek: () => void;
    updateStats: (delta: Partial<GameStats>) => void;
    setGameState: (state: GameState) => void;
    resetGame: () => void;
}

export const useGameStore = create<GameStore>((set) => ({
    stats: { cash: 1000, credit: 650, sanity: 100 },
    week: 1,
    gameState: 'START',
    character: null,
    history: [],

    startGame: (character) => set({
        gameState: 'PLAYING',
        character: character,
        stats: character.initialStats,
        week: 1,
        history: [`Game started as ${character.title}`]
    }),

    nextWeek: () => set((state) => ({
        week: state.week + 1,
        // Weekly deductions could go here if automatic
        stats: {
            ...state.stats,
            cash: state.stats.cash - 0 // Placeholder logic
        }
    })),

    updateStats: (delta) => set((state) => {
        const newStats = {
            cash: state.stats.cash + (delta.cash || 0),
            credit: Math.min(850, Math.max(300, state.stats.credit + (delta.credit || 0))),
            sanity: Math.min(100, Math.max(0, state.stats.sanity + (delta.sanity || 0))),
        };
        return { stats: newStats };
    }),

    setGameState: (state) => set({ gameState: state }),

    resetGame: () => set({
        gameState: 'START',
        week: 1,
        history: []
    })
}));
