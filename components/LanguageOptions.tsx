
import React from 'react';
import { CheckIcon } from './icons/CheckIcon';
import { XIcon } from './icons/XIcon';

interface LanguageOptionsProps {
  options: string[];
  correctAnswer: string;
  userGuess: string | null;
  onGuess: (language: string) => void;
}

export const LanguageOptions: React.FC<LanguageOptionsProps> = ({
  options,
  correctAnswer,
  userGuess,
  onGuess,
}) => {
  const getButtonClass = (option: string) => {
    if (!userGuess) {
      return 'bg-slate-700 hover:bg-slate-600 focus:bg-slate-600';
    }
    if (option === correctAnswer) {
      return 'bg-green-600';
    }
    if (option === userGuess && option !== correctAnswer) {
      return 'bg-red-600';
    }
    return 'bg-slate-700 opacity-60';
  };

  const getIcon = (option: string) => {
    if (!userGuess) return null;
    if (option === correctAnswer) return <CheckIcon />;
    if (option === userGuess && option !== correctAnswer) return <XIcon />;
    return null;
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onGuess(option)}
          disabled={!!userGuess}
          className={`
            w-full p-4 rounded-lg text-lg font-semibold text-white text-left
            transition-all duration-300 ease-in-out transform
            flex justify-between items-center
            focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75
            disabled:cursor-not-allowed
            ${getButtonClass(option)}
            ${!userGuess ? 'hover:scale-105' : ''}
          `}
        >
          <span>{option}</span>
          {getIcon(option)}
        </button>
      ))}
    </div>
  );
};
