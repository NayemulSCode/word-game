export interface WordGroup {
    id: number;
    category: string;
    words: string[];
    isCorrect: boolean;
}

export interface GameLevel {
    id: number;
    difficulty: 'easy' | 'moderate' | 'hard';
    words: string[];
    groups: WordGroup[];
    hint?: string;
}

export type GameScreen = 'menu' | 'game' | 'create' | 'instructions';
