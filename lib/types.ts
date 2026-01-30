export type StatType = 'cash' | 'credit' | 'sanity' | 'health' | 'stamina';

export interface GameStats {
    cash: number;
    credit: number;
    sanity: number;
    health: number;
    stamina: number;
}

export type GameState = 'START' | 'CHARACTER_SELECT' | 'PLAYING' | 'GAME_OVER_NORMAL' | 'GAME_OVER_NOMAD' | 'GAME_OVER_BAD' | 'GAME_OVER_DARK';

export interface Item {
    id: string;
    name: string;
    price: number;
    description: string;
    effect?: Partial<GameStats>;
    resaleValue: number;
}

export interface Job {
    id: string;
    title: string;
    description: string;
    salary: number; // Daily salary
    staminaCost: number; // Daily stamina cost
    requirements: {
        credit?: number;
        sanity?: number;
        health?: number;
        stamina?: number;
        items?: string[];
    };
    risk?: number; // 0-100% chance of something bad happening
}

export interface Character {
    id: string;
    name: string;
    title: string;
    description: string;
    initialStats: GameStats;
    perks: string[];
    startItems?: string[]; // IDs of starting items
}

export interface Choice {
    id: string;
    text: string;
    effect: (stats: GameStats) => Partial<GameStats>;
    description?: string; // e.g. "-$200, +10 Sanity"
    requiredItem?: string;
}

export interface GameEvent {
    id: string;
    month?: number; // Specific month, or -1 for random
    day?: number; // Specific day of month
    type?: StatType; // Related stat
    title: string;
    description: string;
    choices: Choice[];
    requiredCharacter?: string; // If present, only this character gets this event
    condition?: (stats: GameStats, inventory: string[]) => boolean;
}

export interface Playbook {
    characterId: string;
    events: {
        [month: number]: GameEvent[]; // 3 fixed events per month
    };
}
