export type StatType = 'cash' | 'credit' | 'sanity';

export interface GameStats {
    cash: number;
    credit: number;
    sanity: number;
}

export type GameState = 'START' | 'PLAYING' | 'GAME_OVER_NORMAL' | 'GAME_OVER_NOMAD' | 'GAME_OVER_BAD' | 'GAME_OVER_DARK';

export interface Character {
    id: string;
    name: string;
    title: string;
    description: string;
    initialStats: GameStats;
    perks: string[];
}

export interface Choice {
    id: string;
    text: string;
    effect: (stats: GameStats) => Partial<GameStats>;
    description?: string; // e.g. "-$200, +10 Sanity"
}

export interface GameEvent {
    id: string;
    week: number;
    title: string;
    description: string;
    choices: Choice[];
}
