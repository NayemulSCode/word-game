import React from 'react';
import { Play, Plus, HelpCircle } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import type { GameLevel } from '../types/game';

interface MenuScreenProps {
  onStartGame: (difficulty: GameLevel['difficulty']) => void;
  onCreateLevel: () => void;
  onShowInstructions: () => void;
}

export const MenuScreen: React.FC<MenuScreenProps> = ({
  onStartGame,
  onCreateLevel,
  onShowInstructions,
}) => {
  return (
    <Card className="max-w-4xl mx-auto text-center py-12">
      <div className="mb-12 space-y-4">
        <h1 className="text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-violet-600 filter drop-shadow-sm">
          Daily Mix
        </h1>
        <p className="text-xl text-gray-600 font-medium">
          The ultimate word connection puzzle
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto px-4">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800">Start Playing</h2>
          <div className="space-y-3">
            {(['easy', 'moderate', 'hard'] as const).map((diff) => (
              <Button
                key={diff}
                variant={diff === 'moderate' ? 'primary' : 'secondary'}
                className="w-full justify-between group"
                onClick={() => onStartGame(diff)}
              >
                <span className="capitalize">{diff}</span>
                <Play size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </Button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-800">More Options</h2>
          <div className="space-y-3">
            <Button variant="outline" className="w-full" onClick={onShowInstructions}>
              <HelpCircle size={18} /> How to Play
            </Button>
            <Button variant="ghost" className="w-full bg-indigo-50 text-indigo-700" onClick={onCreateLevel}>
              <Plus size={18} /> Create Level
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-12 text-gray-400 text-sm">
        Puzzle updated daily • Made with ❤️
      </div>
    </Card>
  );
};
