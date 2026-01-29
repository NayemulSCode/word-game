import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Plus, Trash2, Save } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import type { GameLevel } from '../types/game';

interface CreateLevelScreenProps {
  onBack: () => void;
  onSaveLevel: (level: GameLevel) => void;
}

interface NewGroup {
  category: string;
  words: string[];
}

export const CreateLevelScreen: React.FC<CreateLevelScreenProps> = ({ onBack, onSaveLevel }) => {
  const [groups, setGroups] = useState<NewGroup[]>([]);
  const [currentCategory, setCurrentCategory] = useState('');
  const [currentWords, setCurrentWords] = useState(['', '', '', '']);
  const [error, setError] = useState<string | null>(null);

  const handleWordChange = (index: number, value: string) => {
    const newWords = [...currentWords];
    newWords[index] = value;
    setCurrentWords(newWords);
    setError(null);
  };

  const handleAddGroup = () => {
    if (!currentCategory.trim()) {
      setError('Category name is required');
      return;
    }
    if (currentWords.some(w => !w.trim())) {
      setError('All 4 words are required');
      return;
    }
    
    // Check duplicates
    const allWords = [...currentWords, ...groups.flatMap(g => g.words)];
    if (new Set(allWords).size !== allWords.length) {
       setError('Duplicate words detected');
       return;
    }

    setGroups([...groups, { category: currentCategory, words: currentWords }]);
    setCurrentCategory('');
    setCurrentWords(['', '', '', '']);
    setError(null);
  };

  const handleRemoveGroup = (index: number) => {
    setGroups(groups.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    if (groups.length !== 4) return;

    const newLevel: GameLevel = {
      id: Date.now(),
      difficulty: 'moderate',
      words: groups.flatMap(g => g.words),
      groups: groups.map((g, i) => ({
        id: i + 1,
        category: g.category,
        words: g.words,
        isCorrect: false
      }))
    };
    onSaveLevel(newLevel);
  };

  return (
    <Card className="max-w-3xl mx-auto space-y-6">
       <div className="flex items-center justify-between">
         <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft size={20} />
            </Button>
            <h1 className="text-xl font-bold text-gray-800">Create Level</h1>
         </div>
         <span className="text-sm font-medium text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
           {groups.length}/4 Groups
         </span>
       </div>

       {/* Input Area */}
       <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 space-y-4">
         <div>
           <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
           <input
             className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
             placeholder="e.g. Fruits"
             value={currentCategory}
             onChange={e => setCurrentCategory(e.target.value)}
           />
         </div>
         <div className="grid grid-cols-2 gap-3">
           {currentWords.map((word, idx) => (
             <input
                key={idx}
                className="w-full p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
                placeholder={`Word ${idx + 1}`}
                value={word}
                onChange={e => handleWordChange(idx, e.target.value)}
             />
           ))}
         </div>
         {error && <p className="text-red-500 text-sm font-medium flex items-center gap-2"><ArrowLeft className="rotate-180" size={14} /> {error}</p>}
         
         <div className="flex justify-end">
           <Button onClick={handleAddGroup} disabled={groups.length >= 4}>
             <Plus size={18} /> Add Group
           </Button>
         </div>
       </div>

       {/* List of Groups */}
       <div className="space-y-3">
         {groups.map((group, idx) => (
           <motion.div 
             key={idx}
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-xl shadow-sm"
           >
             <div>
               <h3 className="font-bold text-gray-800">{group.category}</h3>
               <p className="text-sm text-gray-500">{group.words.join(', ')}</p>
             </div>
             <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50" onClick={() => handleRemoveGroup(idx)}>
               <Trash2 size={18} />
             </Button>
           </motion.div>
         ))}
       </div>

       <div className="pt-6 border-t flex justify-end">
         <Button 
           size="lg" 
           variant="primary" 
           onClick={handleSave} 
           disabled={groups.length !== 4}
           className="w-full md:w-auto"
         >
           <Save size={18} /> Save Level
         </Button>
       </div>
    </Card>
  );
};
