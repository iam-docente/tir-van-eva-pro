import { useState } from 'react';
import { Formula } from './Formula';
import { Check, X, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface QuizProps {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export function Quiz({ question, options, correctIndex, explanation }: QuizProps) {
  const [selected, setSelected] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleSelect = (index: number) => {
    if (selected !== null) return;
    setSelected(index);
    setShowExplanation(true);
  };

  return (
    <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 my-8">
      <div className="flex items-start gap-3 mb-4">
        <HelpCircle className="w-6 h-6 text-blue-400 mt-1 shrink-0" />
        <h4 className="text-lg font-semibold text-slate-100">{question}</h4>
      </div>
      
      <div className="space-y-3">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelect(index)}
            disabled={selected !== null}
            className={`w-full text-left p-4 rounded-lg border transition-all ${
              selected === null
                ? 'bg-slate-900/50 border-slate-700 hover:border-blue-500 hover:bg-slate-900'
                : index === correctIndex
                ? 'bg-emerald-500/10 border-emerald-500 text-emerald-400'
                : selected === index
                ? 'bg-rose-500/10 border-rose-500 text-rose-400'
                : 'bg-slate-900/50 border-slate-700 opacity-50'
            }`}
          >
            <div className="flex items-center justify-between">
              <span>{option}</span>
              {selected !== null && index === correctIndex && <Check className="w-5 h-5" />}
              {selected === index && index !== correctIndex && <X className="w-5 h-5" />}
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {showExplanation && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="mt-6 pt-6 border-t border-slate-700"
          >
            <p className="text-slate-300 text-sm italic">
              <span className="font-bold text-slate-100 italic non-italic block mb-1">
                {selected === correctIndex ? '¡Correcto!' : 'Respuesta incorrecta'}
              </span>
              {explanation}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
