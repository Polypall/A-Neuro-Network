
import React, { useState } from 'react';
import { User } from '../types';

interface AuthProps {
  onLogin: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [profilePic, setProfilePic] = useState<string>('');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (mode === 'forgot') {
      alert(`Instructions to reset password have been sent to ${email}`);
      setMode('login');
      return;
    }

    // Mock Authentication Logic
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      username: username || email.split('@')[0],
      profilePic: profilePic || `https://picsum.photos/seed/${email}/200`,
      interests: {
        hobbies: [],
        talents: [],
        skills: [],
        favoriteGames: [],
        favoriteMovies: [],
        genres: []
      },
      joinedAt: Date.now()
    };
    onLogin(mockUser);
  };

  return (
    <div 
      className="min-h-screen flex items-center justify-center bg-cover bg-center p-4"
      style={{ backgroundImage: `url('https://i.postimg.cc/x1vPmKWG/opt2.jpg')` }}
    >
      <div className="bg-black/60 backdrop-blur-lg p-8 rounded-2xl border border-white/20 w-full max-w-md shadow-2xl">
        <h1 className="text-4xl font-bold text-center text-white text-outline mb-8">
          A-Neuro-Network
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'signup' && (
            <>
              <div>
                <label className="block text-white text-outline mb-1 font-medium">Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full bg-white/10 border border-white/30 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="CoolHuman42"
                />
              </div>
              <div>
                <label className="block text-white text-outline mb-1 font-medium">Profile Picture</label>
                <input
                  type="file"
                  accept="image/jpeg,image/jpg"
                  onChange={handleImageUpload}
                  className="w-full text-white text-sm file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-white text-outline mb-1 font-medium">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white/10 border border-white/30 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="name@email.com"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <label className="block text-white text-outline mb-1 font-medium">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/10 border border-white/30 rounded-lg p-2.5 text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
                placeholder="••••••••"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg text-lg mt-4"
          >
            {mode === 'forgot' ? 'Reset Password' : 'Howdy'}
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          {mode === 'login' ? (
            <>
              <p className="text-white text-outline text-sm">
                Don't have an account?{' '}
                <button onClick={() => setMode('signup')} className="text-blue-400 hover:underline">Sign Up</button>
              </p>
              <button onClick={() => setMode('forgot')} className="text-white/60 text-outline text-xs hover:text-white transition-colors">
                Forgot password?
              </button>
            </>
          ) : (
            <p className="text-white text-outline text-sm">
              Already a member?{' '}
              <button onClick={() => setMode('login')} className="text-blue-400 hover:underline">Log In</button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
