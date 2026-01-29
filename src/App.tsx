import { useState } from 'react';
import type { GameLevel, GameScreen as ScreenType } from './types/game';
import { mockLevels } from './data/levels';
import { MenuScreen } from './screens/MenuScreen';
import { GameScreen } from './screens/GameScreen';
import { InstructionsScreen } from './screens/InstructionsScreen';
import { CreateLevelScreen } from './screens/CreateLevelScreen';
import { AnimatePresence, motion } from 'framer-motion';

function App() {
  const [screen, setScreen] = useState<ScreenType>('menu');
  const [currentLevel, setCurrentLevel] = useState<GameLevel>(mockLevels.moderate);

  const handleStartGame = (difficulty: GameLevel['difficulty']) => {
    setCurrentLevel(mockLevels[difficulty]);
    setScreen('game');
  };

  const handleSaveLevel = (level: GameLevel) => {
    setCurrentLevel(level);
    setScreen('game');
  };

  return (
    <div className="h-screen w-screen bg-slate-50 relative overflow-hidden text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 flex flex-col">
      {/* Background Decor */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-300/30 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-violet-300/30 rounded-full blur-[100px]" />
        <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-fuchsia-200/20 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 flex-1 flex flex-col h-full overflow-hidden">
        <AnimatePresence mode="wait">
          {screen === 'menu' && (
            <motion.div key="menu" className="h-full w-full overflow-y-auto p-4" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <div className="min-h-full flex items-center justify-center">
                 <MenuScreen
                  onStartGame={handleStartGame}
                  onCreateLevel={() => setScreen('create')}
                  onShowInstructions={() => setScreen('instructions')}
                />
              </div>
            </motion.div>
          )}

          {screen === 'game' && (
             <motion.div key="game" className="h-full w-full" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.05 }}>
               <GameScreen 
                 level={currentLevel} 
                 onBack={() => setScreen('menu')}
                 onRestart={() => setCurrentLevel({...currentLevel})} 
                />
             </motion.div>
          )}

          {screen === 'instructions' && (
             <motion.div key="instructions" className="h-full w-full overflow-y-auto p-4" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
               <div className="min-h-full flex items-center justify-center">
                 <InstructionsScreen onBack={() => setScreen('menu')} />
               </div>
             </motion.div>
          )}

          {screen === 'create' && (
             <motion.div key="create" className="h-full w-full overflow-y-auto p-4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
               <div className="min-h-full flex items-center justify-center">
                 <CreateLevelScreen onBack={() => setScreen('menu')} onSaveLevel={handleSaveLevel} />
               </div>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
