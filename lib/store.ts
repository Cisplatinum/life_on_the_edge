import { create } from 'zustand';
import { GameStats, GameState, Character, GameEvent, Item, Job } from './types';

interface GameStore {
    stats: GameStats;
    month: number;
    gameState: GameState;
    character: Character | null;
    inventory: string[];
    currentJob: Job | null;
    history: string[];

    // Actions
    startGame: (character: Character) => void;
    nextMonth: () => void;
    updateStats: (delta: Partial<GameStats>) => void;
    setGameState: (state: GameState) => void;
    resetGame: () => void;
    
    // Inventory & Job
    addItem: (itemId: string) => void;
    removeItem: (itemId: string) => void;
    setJob: (job: Job | null) => void;
}

export const useGameStore = create<GameStore>((set, get) => ({
    stats: { cash: 0, credit: 0, sanity: 0, health: 0, stamina: 0 },
    month: 1,
    gameState: 'START',
    character: null,
    inventory: [],
    currentJob: null,
    history: [],

    startGame: (character) => set({
        gameState: 'PLAYING',
        character: character,
        stats: character.initialStats,
        inventory: character.startItems || [],
        month: 1,
        history: [`Game started as ${character.title}`]
    }),

    nextMonth: () => {
        const { month, stats, currentJob, inventory } = get();
        
        // Monthly income/expenses
        let cashChange = -800; // Basic living cost (Monthly)
        let staminaChange = 0;

        if (currentJob) {
            cashChange += currentJob.salary;
            staminaChange -= (currentJob.staminaCost || 0);
        }
        
        // Check if renting (Inventory contains 'apartment_key' or similar? Or just assume living cost)
        // For now simple calculation.
        
        set((state) => ({
            month: state.month + 1,
            stats: {
                ...state.stats,
                cash: state.stats.cash + cashChange,
                stamina: Math.max(0, state.stats.stamina + staminaChange)
            }
        }));

        // Check max month
        if (month >= 12) {
            // Determine Ending
            const finalStats = get().stats;
            const finalInventory = get().inventory;
            
            if (finalStats.credit >= 600 && finalInventory.includes('apartment')) {
                set({ gameState: 'GAME_OVER_NORMAL' });
            } else if (finalInventory.includes('van') || finalInventory.includes('tent')) {
                set({ gameState: 'GAME_OVER_NOMAD' });
            } else if (finalStats.cash > 5000 && finalStats.credit < 400) {
                 set({ gameState: 'GAME_OVER_DARK' });
            } else {
                set({ gameState: 'GAME_OVER_BAD' });
            }
        }
    },

    updateStats: (delta) => set((state) => {
        const newStats = {
            cash: state.stats.cash + (delta.cash || 0),
            credit: Math.min(850, Math.max(300, state.stats.credit + (delta.credit || 0))),
            sanity: Math.min(100, Math.max(0, state.stats.sanity + (delta.sanity || 0))),
            health: Math.min(100, Math.max(0, state.stats.health + (delta.health || 0))),
            stamina: Math.min(100, Math.max(0, state.stats.stamina + (delta.stamina || 0))),
        };

        // Check Kill Lines
        let newGameState = state.gameState;
        if (newStats.health < 30) {
            // Death
            newGameState = 'GAME_OVER_BAD'; 
        } else if (newStats.sanity < 30) {
            // Breakdown
             // logic to force bad choices or end game? For now, risk of Bad End.
        }
        
        // Immediate failure (C End condition check)
        if (newStats.cash <= 0 && newStats.credit <= 300 && newStats.sanity <= 0) {
            newGameState = 'GAME_OVER_BAD';
        }

        return { stats: newStats, gameState: newGameState };
    }),

    setGameState: (state) => set({ gameState: state }),

    resetGame: () => set({
        gameState: 'START',
        month: 1,
        history: [],
        character: null,
        inventory: [],
        currentJob: null
    }),

    addItem: (itemId) => set((state) => ({ inventory: [...state.inventory, itemId] })),
    removeItem: (itemId) => set((state) => ({ inventory: state.inventory.filter(id => id !== itemId) })),
    setJob: (job) => set({ currentJob: job })
}));
