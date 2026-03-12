import React, { useState } from 'react';
import { useLetterSystem } from '../../context/LetterContext';
import { Card, Button, Input, Select, Badge } from '../ui/Base';
import { UserPlus, UserMinus, Shield, ShieldAlert, User, Trash2 } from 'lucide-react';
import { UserRole } from '../../types';

export const AdminDashboard = () => {
  const { users, addUser, deleteUser } = useLetterSystem();
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState<UserRole>('OFFICER');
  const [parentId, setParentId] = useState('');

  const roles: UserRole[] = ['MANAGER', 'DIRECTOR', 'TEAM_LEADER', 'OFFICER', 'SECRETARY'];

  const handleAdd = () => {
    if (!newName) return;
    addUser({ name: newName, role: newRole, parentId: parentId || undefined });
    setNewName('');
    setParentId('');
  };

  const potentialParents = users.filter(u => {
    if (newRole === 'DIRECTOR') return u.role === 'MANAGER';
    if (newRole === 'TEAM_LEADER') return u.role === 'DIRECTOR';
    if (newRole === 'OFFICER') return u.role === 'TEAM_LEADER';
    return false;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">User & Role Management</h1>
          <p className="text-slate-500">Configure organizational hierarchy and user access.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-1 p-6 h-fit">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-indigo-600" />
            Create New User
          </h3>
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Full Name</label>
              <Input value={newName} onChange={e => setNewName(e.target.value)} placeholder="e.g. John Doe" />
            </div>
            
            <Select 
              label="Role"
              value={newRole}
              onChange={(val) => {
                setNewRole(val as UserRole);
                setParentId('');
              }}
              options={roles.map(r => ({ label: r.replace('_', ' '), value: r }))}
            />

            {potentialParents.length > 0 && (
              <Select
                label="Reports To"
                value={parentId}
                onChange={setParentId}
                options={[
                  { label: 'Select Supervisor...', value: '' },
                  ...potentialParents.map(u => ({ label: `${u.name} (${u.role})`, value: u.id }))
                ]}
              />
            )}

            <Button onClick={handleAdd} className="w-full mt-4" disabled={!newName}>
              Add User Account
            </Button>
          </div>
        </Card>

        <Card className="lg:col-span-2 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Shield className="w-5 h-5 text-indigo-600" />
              Existing Users
            </h3>
            <Badge variant="neutral">{users.length} Users Total</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-3 font-semibold">User</th>
                  <th className="px-6 py-3 font-semibold">Role</th>
                  <th className="px-6 py-3 font-semibold">Superior</th>
                  <th className="px-6 py-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map(user => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center">
                          <User className="w-4 h-4 text-slate-500" />
                        </div>
                        <span className="font-medium text-slate-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={user.role === 'ADMIN' ? 'error' : 'info'}>
                        {user.role.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-sm">
                      {users.find(u => u.id === user.parentId)?.name || '-'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button 
                        onClick={() => deleteUser(user.id)}
                        disabled={user.id === '1'}
                        className="text-slate-400 hover:text-red-600 transition-colors disabled:opacity-30"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};