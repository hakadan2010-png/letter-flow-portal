import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Letter, UserRole, AppState } from '../types';
import { toast } from 'sonner';

interface LetterContextType extends AppState {
  login: (userId: string) => void;
  logout: () => void;
  addUser: (user: Omit<User, 'id'>) => void;
  createLetter: (letter: Omit<Letter, 'id' | 'status' | 'history' | 'receivedAt'>) => void;
  assignLetter: (letterId: string, toUserId: string, note?: string) => void;
  completeTask: (letterId: string, resolution: string) => void;
  deleteUser: (userId: string) => void;
}

const LetterContext = createContext<LetterContextType | undefined>(undefined);

const INITIAL_USERS: User[] = [
  { id: '1', name: 'System Admin', role: 'ADMIN' },
  { id: '2', name: 'Sarah Secretary', role: 'SECRETARY' },
  { id: '3', name: 'Michael Manager', role: 'MANAGER' },
  { id: '4', name: 'David Director 1', role: 'DIRECTOR', parentId: '3' },
  { id: '5', name: 'Diana Director 2', role: 'DIRECTOR', parentId: '3' },
  { id: '6', name: 'Donald Director 3', role: 'DIRECTOR', parentId: '3' },
  { id: '7', name: 'Daisy Director 4', role: 'DIRECTOR', parentId: '3' },
  { id: '8', name: 'Tom Team Leader', role: 'TEAM_LEADER', parentId: '4' },
  { id: '9', name: 'Olivia Officer', role: 'OFFICER', parentId: '8' },
];

export const LetterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('portal_users');
    return saved ? JSON.parse(saved) : INITIAL_USERS;
  });

  const [letters, setLetters] = useState<Letter[]>(() => {
    const saved = localStorage.getItem('portal_letters');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('portal_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    localStorage.setItem('portal_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('portal_letters', JSON.stringify(letters));
  }, [letters]);

  useEffect(() => {
    localStorage.setItem('portal_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  const login = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      toast.success(`Welcome back, ${user.name}`);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    toast.info('Logged out');
  };

  const addUser = (userData: Omit<User, 'id'>) => {
    const newUser = { ...userData, id: Math.random().toString(36).substr(2, 9) };
    setUsers([...users, newUser]);
    toast.success('User created successfully');
  };

  const deleteUser = (userId: string) => {
    setUsers(users.filter(u => u.id !== userId));
    toast.success('User deleted');
  };

  const createLetter = (letterData: any) => {
    const manager = users.find(u => u.role === 'MANAGER');
    if (!manager) {
      toast.error('No manager found to assign letter to');
      return;
    }

    const newLetter: Letter = {
      ...letterData,
      id: `LET-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      status: 'ASSIGNED_TO_MANAGER',
      currentHandlerId: manager.id,
      assignedToManagerId: manager.id,
      receivedAt: new Date().toISOString(),
      history: [{
        id: Math.random().toString(36).substr(2, 9),
        fromId: currentUser?.id || 'SYSTEM',
        toId: manager.id,
        action: 'CREATED_AND_ASSIGNED_TO_MANAGER',
        timestamp: new Date().toISOString()
      }]
    };
    setLetters([newLetter, ...letters]);
    toast.success('Letter registered and assigned to Manager');
  };

  const assignLetter = (letterId: string, toUserId: string, note?: string) => {
    setLetters(prev => prev.map(letter => {
      if (letter.id !== letterId) return letter;

      const toUser = users.find(u => u.id === toUserId);
      if (!toUser) return letter;

      let newStatus = letter.status;
      const updates: Partial<Letter> = {};

      if (toUser.role === 'DIRECTOR') {
        newStatus = 'ASSIGNED_TO_DIRECTOR';
        updates.assignedToDirectorId = toUserId;
      } else if (toUser.role === 'TEAM_LEADER') {
        newStatus = 'ASSIGNED_TO_TEAM_LEADER';
        updates.assignedToTeamLeaderId = toUserId;
      } else if (toUser.role === 'OFFICER') {
        newStatus = 'ASSIGNED_TO_OFFICER';
        updates.assignedToOfficerId = toUserId;
      }

      return {
        ...letter,
        ...updates,
        status: newStatus,
        currentHandlerId: toUserId,
        history: [...letter.history, {
          id: Math.random().toString(36).substr(2, 9),
          fromId: currentUser?.id || 'SYSTEM',
          toId: toUserId,
          action: `ASSIGNED_TO_${toUser.role}`,
          timestamp: new Date().toISOString(),
          note
        }]
      };
    }));
    toast.success('Letter assigned successfully');
  };

  const completeTask = (letterId: string, resolution: string) => {
    setLetters(prev => prev.map(letter => {
      if (letter.id !== letterId) return letter;

      return {
        ...letter,
        status: 'COMPLETED',
        resolution,
        currentHandlerId: 'FINISHED',
        history: [...letter.history, {
          id: Math.random().toString(36).substr(2, 9),
          fromId: currentUser?.id || 'SYSTEM',
          toId: 'SYSTEM',
          action: 'TASK_COMPLETED',
          timestamp: new Date().toISOString(),
          note: resolution
        }]
      };
    }));
    toast.success('Task completed! Superiors have been notified.');
  };

  return (
    <LetterContext.Provider value={{ 
      users, letters, currentUser, 
      login, logout, addUser, createLetter, assignLetter, completeTask, deleteUser
    }}>
      {children}
    </LetterContext.Provider>
  );
};

export const useLetterSystem = () => {
  const context = useContext(LetterContext);
  if (!context) throw new Error('useLetterSystem must be used within a LetterProvider');
  return context;
};