import { create } from 'zustand';
import { GameStats, GameState, Character, GameEvent, Item, Job, Playbook } from './types';
import { characterPlaybooks, randomEvents } from './playbooks';
import { formatGameDate } from './utils';

interface GameStore {
    stats: GameStats;
    month: number;
    gameState: GameState;
    character: Character | null;
    inventory: string[];
    currentJob: Job | null;
    history: string[];
    eventStep: number; // 0 to 4 (M, R, M, R, M)

    // Actions
    startGame: (character: Character) => void;
    handleEventChoice: (choiceId: string, effect: (stats: GameStats) => Partial<GameStats>) => void;
    nextMonth: () => void;
    updateStats: (delta: Partial<GameStats>) => void;
    setGameState: (state: GameState) => void;
    resetGame: () => void;

    // Inventory & Job
    addItem: (itemId: string) => void;
    removeItem: (itemId: string) => void;
    setJob: (job: Job | null) => void;

    // Getters
    getCurrentEvent: () => GameEvent | null;
}

export const useGameStore = create<GameStore>((set, get) => ({
    stats: { cash: 0, credit: 0, sanity: 0, health: 0, stamina: 0 },
    month: 1,
    gameState: 'START',
    character: null,
    inventory: [],
    currentJob: null,
    history: [],
    eventStep: 0,

    startGame: (character) => set({
        gameState: 'PLAYING',
        character: character,
        stats: character.initialStats,
        inventory: character.startItems || [],
        month: 1,
        eventStep: 0,
        history: [`Game started as ${character.title}`]
    }),

    handleEventChoice: (choiceId, effect) => {
        // Apply effect
        const { stats } = get();
        const delta = effect(stats);
        get().updateStats(delta);

        // Advance Step
        const currentStep = get().eventStep;
        if (currentStep >= 4) {
            // End of Month
            get().nextMonth();
        } else {
            set((state) => ({ eventStep: state.eventStep + 1 }));
        }
    },

    nextMonth: () => {
        const { month, currentJob } = get();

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
            eventStep: 0, // Reset step
            stats: {
                ...state.stats,
                cash: state.stats.cash + cashChange,
                stamina: Math.max(0, state.stats.stamina + staminaChange)
            },
            history: [...state.history, `${formatGameDate(state.month)} 结束了`]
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
        currentJob: null,
        eventStep: 0
    }),

    addItem: (itemId) => set((state) => ({ inventory: [...state.inventory, itemId] })),
    removeItem: (itemId) => set((state) => ({ inventory: state.inventory.filter(id => id !== itemId) })),
    setJob: (job) => set({ currentJob: job }),

    getCurrentEvent: () => {
        const { character, month, eventStep } = get();
        if (!character) return null;

        const playbook = characterPlaybooks[character.id];
        if (!playbook) return null;

        const monthEvents = playbook.events[month] || []; // Fallback?

        // Pattern: M1 (0), R1 (1), M2 (2), R2 (3), M3 (4)
        if (eventStep % 2 === 0) {
            // Main Event
            const mainIndex = eventStep / 2;
            return monthEvents[mainIndex] || {
                id: 'fallback_main',
                title: 'No Event',
                description: 'Nothing happened.',
                choices: [{ id: 'ok', text: 'OK', effect: () => ({}) }]
            };
        } else {
            // Random Event
            // Determine random event deterministically or randomly? 
            // For now simple random from pool
            const randomIndex = Math.floor(Math.random() * randomEvents.length);
            return randomEvents[randomIndex];
        }
    }

}));
