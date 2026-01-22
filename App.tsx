
import React, { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { Home } from './components/Home';
import { GroupView } from './components/GroupView';
import { Profile } from './components/Profile';
import { TermsModal } from './components/TermsModal';
import { User, GroupId } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'home' | 'group' | 'profile'>('home');
  const [activeGroupId, setActiveGroupId] = useState<GroupId | null>(null);
  const [showTerms, setShowTerms] = useState(false);

  // Mock checking local storage for session
  useEffect(() => {
    const savedUser = localStorage.getItem('ann_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('ann_user', JSON.stringify(userData));
    setShowTerms(true);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ann_user');
    setCurrentView('home');
    setActiveGroupId(null);
  };

  if (!user) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: `url('https://i.postimg.cc/vZrvnWpq/opt3.jpg')` }}>
      {/* Navigation Header */}
      <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-md border-b border-white/10 px-4 py-3 flex justify-between items-center text-white">
        <h1 
          className="text-xl font-bold cursor-pointer hover:text-blue-300 transition-colors"
          onClick={() => { setCurrentView('home'); setActiveGroupId(null); }}
        >
          A-Neuro-Network
        </h1>
        <div className="flex gap-4 items-center">
          <button 
            onClick={() => setCurrentView('profile')}
            className="hover:underline text-sm"
          >
            My Profile
          </button>
          <button 
            onClick={handleLogout}
            className="bg-red-600/80 hover:bg-red-700 px-3 py-1 rounded text-sm transition-all"
          >
            Logout
          </button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-4xl text-white">
        {currentView === 'home' && (
          <Home onGroupSelect={(id) => { setActiveGroupId(id); setCurrentView('group'); }} />
        )}

        {currentView === 'group' && activeGroupId && (
          <GroupView groupId={activeGroupId} onBack={() => { setCurrentView('home'); setActiveGroupId(null); }} />
        )}

        {currentView === 'profile' && user && (
          <Profile user={user} onUpdate={(u) => setUser(u)} />
        )}
      </main>

      {showTerms && <TermsModal onClose={() => setShowTerms(false)} />}
    </div>
  );
};

export default App;
