
import React, { useState } from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
  onUpdate: (user: User) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [interests, setInterests] = useState(user.interests);
  const [activeTab, setActiveTab] = useState<'info' | 'interests'>('info');

  const updateInterest = (field: keyof User['interests'], value: string) => {
    if (!value.trim()) return;
    const newList = [...interests[field], value];
    const newInterests = { ...interests, [field]: newList };
    setInterests(newInterests);
    onUpdate({ ...user, interests: newInterests });
  };

  const removeInterest = (field: keyof User['interests'], index: number) => {
    const newList = interests[field].filter((_, i) => i !== index);
    const newInterests = { ...interests, [field]: newList };
    setInterests(newInterests);
    onUpdate({ ...user, interests: newInterests });
  };

  return (
    <div className="bg-black/40 backdrop-blur-lg rounded-2xl border border-white/10 overflow-hidden max-w-2xl mx-auto">
      <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600 relative">
        <div className="absolute -bottom-12 left-8 flex items-end gap-6">
          <img 
            src={user.profilePic || `https://picsum.photos/seed/${user.email}/200`} 
            alt="Profile" 
            className="w-24 h-24 rounded-2xl border-4 border-slate-900 object-cover"
          />
          <div className="mb-2">
            <h2 className="text-2xl font-bold">{user.username}</h2>
            <p className="text-white/60 text-sm">Member since {new Date(user.joinedAt).toLocaleDateString()}</p>
          </div>
        </div>
      </div>

      <div className="mt-16 p-8">
        <div className="flex gap-4 border-b border-white/10 mb-8">
          <button 
            onClick={() => setActiveTab('info')}
            className={`pb-2 px-4 transition-colors ${activeTab === 'info' ? 'border-b-2 border-blue-500 text-blue-400' : 'text-white/50 hover:text-white'}`}
          >
            Basic Info
          </button>
          <button 
            onClick={() => setActiveTab('interests')}
            className={`pb-2 px-4 transition-colors ${activeTab === 'interests' ? 'border-b-2 border-blue-500 text-blue-400' : 'text-white/50 hover:text-white'}`}
          >
            Interests & Skills
          </button>
        </div>

        {activeTab === 'info' ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="text-white/40 text-xs uppercase font-bold mb-1">Email</p>
                <p>{user.email}</p>
              </div>
              <div className="bg-white/5 p-4 rounded-xl">
                <p className="text-white/40 text-xs uppercase font-bold mb-1">User ID</p>
                <p className="font-mono text-sm">{user.id}</p>
              </div>
            </div>
            
            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl">
              <h4 className="font-bold text-red-400 mb-2">Safety Report</h4>
              <p className="text-sm text-white/70">If you believe your account has been compromised or you've encountered a scammer pretending to be you, please use our immediate safety check.</p>
              <button onClick={() => alert('Support ticket created for identity verification.')} className="mt-4 bg-red-600/20 hover:bg-red-600/40 text-red-400 px-4 py-2 rounded-lg text-sm border border-red-500/30 transition-all">
                Report Identity Scam
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {(Object.keys(interests) as Array<keyof User['interests']>).map(key => (
              <div key={key}>
                <h4 className="text-sm font-bold text-white/50 uppercase tracking-widest mb-3">{key.replace(/([A-Z])/g, ' $1')}</h4>
                <div className="flex flex-wrap gap-2 mb-3">
                  {interests[key].map((item, idx) => (
                    <span key={idx} className="bg-blue-600/30 border border-blue-500/30 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                      {item}
                      <button onClick={() => removeInterest(key, idx)} className="hover:text-red-400 text-xs">✕</button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder={`Add ${key.replace(/([A-Z])/g, ' $1').toLowerCase()}...`}
                    className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm flex-grow focus:outline-none focus:ring-1 focus:ring-blue-500"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        updateInterest(key, e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                  <button 
                    onClick={(e) => {
                      const input = e.currentTarget.previousSibling as HTMLInputElement;
                      updateInterest(key, input.value);
                      input.value = '';
                    }}
                    className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
