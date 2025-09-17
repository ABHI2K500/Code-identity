
import React from 'react';

interface HeaderProps {
  score: number;
}

export const Header: React.FC<HeaderProps> = ({ score }) => {
  return (
    <header className="flex justify-between items-center border-b-2 border-slate-700 pb-4">
      <h1 className="text-3xl sm:text-4xl font-bold tracking-wider text-cyan-400">
        Code <span className="text-slate-100">Identity</span>
      </h1>
      <div className="text-right">
        <span className="text-sm text-slate-400 uppercase tracking-widest">Score</span>
        <p className="text-3xl font-mono font-bold text-white">{score}</p>
      </div>
    </header>
  );
};
