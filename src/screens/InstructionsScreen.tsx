import React from 'react';
import { X, CheckCircle2, AlertTriangle, Heart } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

interface InstructionsScreenProps {
  onBack: () => void;
}

export const InstructionsScreen: React.FC<InstructionsScreenProps> = ({ onBack }) => {
  return (
    <Card className="max-w-3xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">How to Play</h1>
        <Button variant="ghost" size="sm" onClick={onBack}>
          <X size={24} />
        </Button>
      </div>

      <div className="space-y-8">
        <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
          <h2 className="text-xl font-bold text-indigo-900 mb-2 flex items-center gap-2">
            <CheckCircle2 className="text-indigo-600" /> Objective
          </h2>
          <p className="text-indigo-800 text-lg">
            Find groups of 4 related words. There are 4 groups to find!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <section className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b pb-2">Top Rules</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex gap-3">
                <span className="font-bold text-indigo-600">1.</span>
                Select 4 words that share a common theme.
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-indigo-600">2.</span>
                Tap "Confirm" to check your guess.
              </li>
              <li className="flex gap-3">
                <span className="font-bold text-indigo-600">3.</span>
                Find all 4 groups to win!
              </li>
            </ul>
          </section>

          <section className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 border-b pb-2">Game Mechanics</h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex items-center gap-2">
                <AlertTriangle size={18} className="text-amber-500" />
                <span>"Almost" means 3/4 correct</span>
              </li>
              <li className="flex items-center gap-2">
                <Heart size={18} className="text-rose-500" />
                <span>You have 6 lives</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-green-500" />
                <span>Words only belong to one group</span>
              </li>
            </ul>
          </section>
        </div>

        <div className="pt-6 border-t">
          <Button onClick={onBack} size="lg" className="w-full md:w-auto">
            Got it, let's play!
          </Button>
        </div>
      </div>
    </Card>
  );
};
