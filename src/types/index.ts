import React from 'react';

export type UserRole = 'ADMIN' | 'SECRETARY' | 'MANAGER' | 'DIRECTOR' | 'TEAM_LEADER' | 'OFFICER';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  parentId?: string; // Who they report to
}

export type LetterStatus = 'NEW' | 'ASSIGNED_TO_MANAGER' | 'ASSIGNED_TO_DIRECTOR' | 'ASSIGNED_TO_TEAM_LEADER' | 'ASSIGNED_TO_OFFICER' | 'COMPLETED';

export interface Letter {
  id: string;
  title: string;
  content: string;
  source: string;
  scanUrl: string;
  receivedAt: string;
  status: LetterStatus;
  currentHandlerId: string;
  assignedToManagerId?: string;
  assignedToDirectorId?: string;
  assignedToTeamLeaderId?: string;
  assignedToOfficerId?: string;
  resolution?: string;
  history: HistoryItem[];
}

export interface HistoryItem {
  id: string;
  fromId: string;
  toId: string;
  action: string;
  timestamp: string;
  note?: string;
}

export interface AppState {
  users: User[];
  letters: Letter[];
  currentUser: User | null;
}