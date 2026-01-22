
import React from 'react';
import { GROUPS, GroupId } from '../types';

interface HomeProps {
  onGroupSelect: (id: GroupId) => void;
}

export const Home: React.FC<HomeProps> = ({ onGroupSelect }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="text-center space-y-2">
        <h2 className="text-4xl font-extrabold tracking-tight">Welcome to the Safe Space</h2>
        <p className="text-lg text-white/80">Connect with others who understand. Select a sub-network to begin.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {GROUPS.map((group) => (
          <button
            key={group.id}
            onClick={() => onGroupSelect(group.id)}
            className={`${group.color} p-6 rounded-2xl shadow-xl hover:scale-105 transition-transform text-left group flex flex-col justify-between h-48 border border-white/10`}
          >
            <div>
              <h3 className="text-2xl font-bold mb-2">{group.name}</h3>
              <p className="text-white/90 text-sm leading-relaxed">{group.description}</p>
            </div>
            <div className="flex justify-end">
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-semibold backdrop-blur-sm">
                Join Chat →
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
