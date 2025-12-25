
import React, { useState, useEffect } from 'react';
import { store } from '../services/mockStore';
import { User, UserRole } from '../types';

const UserManagement: React.FC<{ user: User }> = () => {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    setUsers(store.getUsers());
  }, []);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
          <h3 className="font-bold text-slate-800">System Users</h3>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">User Info</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Role</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase">Status</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-400 uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {users.map(u => (
              <tr key={u.id}>
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-900">{u.name}</div>
                  <div className="text-xs text-slate-400">{u.email}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-wider ${
                    u.role === UserRole.ADMIN ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-700'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                   <button className="text-xs font-bold text-slate-400 hover:text-slate-900 uppercase">Manage</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="bg-blue-600 rounded-2xl p-6 text-white flex items-center justify-between">
        <div>
          <h4 className="text-lg font-bold">Manage Roles & Permissions</h4>
          <p className="text-sm opacity-80">Grant specific dashboard access to team members based on their job requirements.</p>
        </div>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:bg-slate-50 transition-colors">
          Invite New User
        </button>
      </div>
    </div>
  );
};

export default UserManagement;
