
import React, { useState } from 'react';
import { INITIAL_USERS } from '../constants';
import { User } from '../types';

const Login: React.FC<{ onLogin: (u: User) => void }> = ({ onLogin }) => {
  const [error, setError] = useState('');

  const handleDemoLogin = (email: string) => {
    const user = INITIAL_USERS.find(u => u.email === email);
    if (user) onLogin(user);
    else setError('User not found');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 space-y-8 animate-fadeIn">
        <div className="text-center">
          <div className="inline-block p-4 rounded-2xl bg-blue-50 text-blue-600 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-12 h-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">OmniStock OMS</h1>
          <p className="mt-2 text-slate-500 font-medium">Precision Inventory Management System</p>
        </div>

        <div className="space-y-4">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Select Demo Identity</p>
          {INITIAL_USERS.map(u => (
            <button
              key={u.id}
              onClick={() => handleDemoLogin(u.email)}
              className="w-full flex items-center justify-between px-6 py-4 border border-slate-200 rounded-2xl hover:bg-blue-50 hover:border-blue-200 transition-all group"
            >
              <div className="text-left">
                <div className="font-bold text-slate-800 group-hover:text-blue-700">{u.name}</div>
                <div className="text-xs text-slate-400 font-medium">{u.role}</div>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-slate-300 group-hover:text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>

        {error && <p className="text-rose-500 text-sm font-bold text-center">{error}</p>}
        
        <div className="pt-4 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">© 2024 OmniStock Systems Inc. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
