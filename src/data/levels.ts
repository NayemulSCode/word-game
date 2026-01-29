import type { GameLevel } from '../types/game';

export const mockLevels: Record<'easy' | 'moderate' | 'hard', GameLevel> = {
    easy: {
        id: 1,
        difficulty: 'easy',
        words: ['Apple', 'Banana', 'Orange', 'Grape', 'Carrot', 'Broccoli', 'Potato', 'Tomato', 'Dog', 'Cat', 'Fish', 'Bird', 'Book', 'Pen', 'Pencil', 'Paper'],
        groups: [
            { id: 1, category: 'Fruits', words: ['Apple', 'Banana', 'Orange', 'Grape'], isCorrect: false },
            { id: 2, category: 'Vegetables', words: ['Carrot', 'Broccoli', 'Potato', 'Tomato'], isCorrect: false },
            { id: 3, category: 'Animals', words: ['Dog', 'Cat', 'Fish', 'Bird'], isCorrect: false },
            { id: 4, category: 'School Supplies', words: ['Book', 'Pen', 'Pencil', 'Paper'], isCorrect: false }
        ]
    },
    moderate: {
        id: 2,
        difficulty: 'moderate',
        words: ['Man-E-Faces', 'Hindenburg', 'Teela', 'Dual wheel', 'Fixed', 'Swivel', 'Paris', 'Gypsum', 'Challenger', 'He-Man', 'Chernobyl', 'Clay', 'Skeletor', 'Lime', 'Fishermen', 'Titanic'],
        groups: [
            { id: 1, category: 'He-Man Characters', words: ['Man-E-Faces', 'Teela', 'He-Man', 'Skeletor'], isCorrect: false },
            { id: 2, category: 'Disasters', words: ['Hindenburg', 'Challenger', 'Chernobyl', 'Titanic'], isCorrect: false },
            { id: 3, category: 'Types of Wheels', words: ['Dual wheel', 'Fixed', 'Swivel', 'Lime'], isCorrect: false },
            { id: 4, category: 'Types of Clay', words: ['Gypsum', 'Clay', 'Paris', 'Fishermen'], isCorrect: false }
        ],
        hint: "Some connections might be wordplay or require creative thinking"
    },
    hard: {
        id: 3,
        difficulty: 'hard',
        words: ['Mozart', 'Beethoven', 'Bach', 'Chopin', 'Einstein', 'Newton', 'Galileo', 'Tesla', 'Rome', 'Athens', 'Sparta', 'Corinth', 'Red', 'Blue', 'Green', 'Yellow'],
        groups: [
            { id: 1, category: 'Classical Composers', words: ['Mozart', 'Beethoven', 'Bach', 'Chopin'], isCorrect: false },
            { id: 2, category: 'Scientists', words: ['Einstein', 'Newton', 'Galileo', 'Tesla'], isCorrect: false },
            { id: 3, category: 'Ancient Greek Cities', words: ['Rome', 'Athens', 'Sparta', 'Corinth'], isCorrect: false },
            { id: 4, category: 'Primary Colors', words: ['Red', 'Blue', 'Green', 'Yellow'], isCorrect: false }
        ],
        hint: "Think beyond the obvious connections"
    }
};
