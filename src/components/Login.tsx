import React, { useState } from 'react';
import { useLetterSystem } from '../context/LetterContext';
import { Button, Input, Card, Select } from './ui/Base';
import { LogIn, Key, Mail, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

export const Login = () => {
  const { users, login } = useLetterSystem();
  const [selectedUser, setSelectedUser] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedUser) {
      login(selectedUser);
    }
  };

  const roles = [
    { type: 'ADMIN', color: 'bg-red-100 text-red-700 border-red-200' },
    { type: 'SECRETARY', color: 'bg-blue-100 text-blue-700 border-blue-200' },
    { type: 'MANAGER', color: 'bg-purple-100 text-purple-700 border-purple-200' },
    { type: 'DIRECTOR', color: 'bg-amber-100 text-amber-700 border-amber-200' },
    { type: 'TEAM_LEADER', color: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    { type: 'OFFICER', color: 'bg-slate-100 text-slate-700 border-slate-200' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-md"
    >
      <Card className="p-8 shadow-xl border-t-4 border-t-indigo-600">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center">
            <ShieldCheck className="w-10 h-10 text-indigo-600" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-center text-slate-900 mb-2">Internal Portal</h1>
        <p className="text-slate-500 text-center text-sm mb-8">Select your identity to access the workflow</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <Select
              label="Select User Profile"
              value={selectedUser}
              onChange={setSelectedUser}
              options={[
                { label: 'Select a user...', value: '' },
                ...users.map(u => ({ label: `${u.name} (${u.role})`, value: u.id }))
              ]}
            />
            <div className="relative">
              <label className="text-sm font-medium text-slate-700 mb-1.5 block">Security Key</label>
              <Input type="password" value="••••••••" readOnly className="pl-10" />
              <Key className="w-4 h-4 text-slate-400 absolute left-3 top-[38px]" />
            </div>
          </div>

          <Button type="submit" className="w-full h-12" disabled={!selectedUser}>
            Sign In to Dashboard
          </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">Role Legend</h3>
          <div className="grid grid-cols-2 gap-2">
            {roles.map(role => (
              <div key={role.type} className={`text-[10px] px-2 py-1 rounded font-medium ${role.color}`}>
                {role.type.replace('_', ' ')}
              </div>
            ))}
          </div>
        </div>
      </Card>
      
      <p className="mt-6 text-center text-slate-400 text-xs">
        &copy; 2024 Organization Secure Letter Flow System
      </p>
    </motion.div>
  );
};