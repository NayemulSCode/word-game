import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, RefreshCw, Shuffle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import type { GameLevel, WordGroup } from '../types/game';
import { cn } from '../utils/cn';

interface GameScreenProps {
  level: GameLevel;
  onBack: () => void;
  onRestart: () => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ level, onBack, onRestart }) => {
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [foundGroups, setFoundGroups] = useState<WordGroup[]>([]);
  const [lives, setLives] = useState<number>(6);
  const [shuffledWords, setShuffledWords] = useState<string[]>([]);
  const [message, setMessage] = useState<{ text: string; type: 'success' | 'error' | 'warning' } | null>(null);

  // Initialize game
  useEffect(() => {
    setShuffledWords([...level.words].sort(() => Math.random() - 0.5));
    setFoundGroups([]);
    setSelectedWords([]);
    setLives(6);
    setMessage(null);
  }, [level]);

  const showMessageWithTimeout = (text: string, type: 'success' | 'error' | 'warning', duration = 3000) => {
    setMessage({ text, type });
    setTimeout(() => setMessage(null), duration);
  };

  const handleWordClick = (word: string) => {
    if (selectedWords.includes(word)) {
      setSelectedWords(prev => prev.filter(w => w !== word));
    } else if (selectedWords.length < 4) {
      setSelectedWords(prev => [...prev, word]);
    }
  };

  const checkGroup = useCallback(() => {
    if (selectedWords.length !== 4) return;

    // Check strict match
    const matchingGroup = level.groups.find(group => {
      const sortedSelected = [...selectedWords].sort();
      const sortedGroup = [...group.words].sort();
      return sortedSelected.every((word, idx) => word === sortedGroup[idx]);
    });

    if (matchingGroup) {
      setFoundGroups(prev => [...prev, { ...matchingGroup, isCorrect: true }]);
      setSelectedWords([]);
      showMessageWithTimeout(`Correct! ${matchingGroup.category}`, 'success');
      
      if (foundGroups.length + 1 === 4) {
        showMessageWithTimeout("🎉 You found all groups!", 'success', 5000);
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    } else {
      // Check for 'one away'
      const oneAway = level.groups.some(group => {
        const common = selectedWords.filter(word => group.words.includes(word));
        return common.length === 3;
      });

      if (oneAway) {
        showMessageWithTimeout("Almost! 3 out of 4 correct", 'warning');
      } else {
        setLives(prev => prev - 1);
        showMessageWithTimeout("Incorrect guess, try again", 'error');
        if (lives <= 1) {
           showMessageWithTimeout("Game Over!", 'error', 5000);
        }
      }
      setSelectedWords([]); 
    }
  }, [selectedWords, level.groups, foundGroups.length, lives]);

  const shuffleWords = () => {
    const foundWords = foundGroups.flatMap(g => g.words);
    const wordsToShuffle = shuffledWords.filter(w => !foundWords.includes(w));
    const newlyShuffled = wordsToShuffle.sort(() => Math.random() - 0.5);
    setShuffledWords(newlyShuffled);
  };

  // Filter out found words from the grid
  const activeWords = shuffledWords.filter(word => !foundGroups.some(g => g.words.includes(word)));

  return (
    <div className="h-full flex flex-col max-w-4xl mx-auto px-4 pb-4">
      {/* Header */}
      <div className="shrink-0 py-4">
        <div className="flex justify-between items-center bg-white/60 backdrop-blur-xl p-3 rounded-2xl border border-white/50 shadow-sm">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack} className="h-10 w-10 p-0 rounded-xl">
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className="text-lg font-bold text-gray-800 leading-tight">Daily Mix</h1>
              <div className="flex gap-1">
                {[...Array(6)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      scale: i < lives ? 1 : 0.8,
                      opacity: i < lives ? 1 : 0.3,
                      backgroundColor: i < lives ? '#ef4444' : '#d1d5db'
                    }}
                    className="w-2 h-2 rounded-full"
                  />
                ))}
            </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onRestart} className="h-10 w-10 p-0 rounded-xl">
              <RefreshCw size={20} />
            </Button>
          </div>
        </div>
      </div>

       {/* Message Toast */}
       <AnimatePresence>
        {message && (
          <motion.div
            initial={{ opacity: 0, y: -20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -20, x: '-50%' }}
            className={cn(
              "fixed z-50 px-6 py-3 rounded-2xl font-bold shadow-xl backdrop-blur-md border transition-all duration-300",
              // Mobile: Top center
              "top-24 left-1/2 -translate-x-1/2 w-max max-w-[90vw]",
              // Desktop: Bottom right (or top right) to use empty space
              "md:top-auto md:bottom-8 md:right-8 md:left-auto md:translate-x-0",
              message.type === 'success' ? "bg-green-100/90 text-green-800 border-green-200" :
              message.type === 'warning' ? "bg-amber-100/90 text-amber-800 border-amber-200" :
              "bg-red-100/90 text-red-800 border-red-200"
            )}
          >
            {message.text}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex-1 min-h-0 flex flex-col gap-2">
        {/* Found Groups */}
        <div className="shrink-0 space-y-2">
           <AnimatePresence initial={false}>
            {foundGroups.map((group) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="bg-green-100/80 backdrop-blur-sm border border-green-200 rounded-xl p-3 text-center shadow-sm"
              >
                <h3 className="font-bold text-green-900 text-sm uppercase tracking-wider">{group.category}</h3>
                <p className="text-green-800 text-sm font-medium leading-tight">{group.words.join(', ')}</p>
              </motion.div>
            ))}
           </AnimatePresence>
        </div>

        {/* Game Grid */}
        <div className="flex-1 min-h-0 flex items-center justify-center py-2">
          <motion.div layout className="grid grid-cols-4 gap-2 w-full max-w-md content-center">
            <AnimatePresence mode="popLayout">
              {activeWords.map((word) => {
                const isSelected = selectedWords.includes(word);
                return (
                  <motion.button
                    layout
                    key={word}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ 
                      opacity: 1, 
                      scale: isSelected ? 0.95 : 1,
                      backgroundColor: isSelected ? '#4f46e5' : 'rgba(255, 255, 255, 0.9)',
                      color: isSelected ? '#ffffff' : '#1f2937',
                    }}
                    exit={{ opacity: 0, scale: 0 }}
                    whileHover={{ scale: isSelected ? 0.95 : 1.02 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => handleWordClick(word)}

                    className={cn(
                      "aspect-square rounded-2xl font-bold text-sm sm:text-base shadow-sm border transition-all flex items-center justify-center break-words select-none p-1 cursor-pointer",
                      isSelected 
                        ? "border-indigo-600 shadow-inner" 
                        : "border-white/50 shadow-indigo-500/5 hover:bg-white"
                    )}
                  >
                    <span className="leading-tight">{word}</span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Controls */}
      <div className="shrink-0 pt-4 pb-2">
        <div className="flex justify-center gap-3">
          <Button variant="secondary" onClick={() => setSelectedWords([])} disabled={selectedWords.length === 0} className="rounded-2xl bg-white/80 border-white/50">
             Deselect
          </Button>
          <Button variant="secondary" onClick={shuffleWords} className="rounded-2xl bg-white/80 border-white/50">
            <Shuffle size={18} />
          </Button>
          <Button 
            variant="primary" 
            onClick={checkGroup} 
            disabled={selectedWords.length !== 4}
            className={cn("px-8 rounded-2xl shadow-lg shadow-indigo-500/25", selectedWords.length !== 4 && "opacity-50 cursor-not-allowed")}
          >
            Submit
          </Button>
        </div>

         {lives === 0 && (
           <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
              <Card className="text-center p-8 m-4 max-w-sm w-full">
                <h2 className="text-2xl font-bold mb-2">Game Over</h2>
                 <p className="mb-6 text-gray-600">Better luck next time!</p>
                 <Button variant="primary" onClick={onRestart} className="w-full">Try Again</Button>
              </Card>
           </div>
         )}
         
         {foundGroups.length === 4 && (
            <div className="absolute inset-0 z-50 flex items-center justify-center bg-indigo-500/20 backdrop-blur-[2px]">
              <Card className="text-center p-8 m-4 max-w-sm w-full">
                <h2 className="text-3xl font-bold mb-2">You Won! 🎉</h2>
                 <p className="mb-6 text-gray-600">Great job finding all the groups!</p>
                 <Button variant="primary" onClick={onRestart} className="w-full">Play Again</Button>
              </Card>
           </div>
         )}
      </div>
    </div>
  );
};
