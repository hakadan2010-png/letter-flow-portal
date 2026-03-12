import React, { useState } from 'react';
import { LetterProvider, useLetterSystem } from './context/LetterContext';
import { UserRole, Letter } from './types';
import { Layout } from './components/Layout';
import { Login } from './components/Login';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { SecretaryDashboard } from './components/dashboards/SecretaryDashboard';
import { WorkflowDashboard } from './components/dashboards/WorkflowDashboard';
import { Toaster } from 'sonner';

const AppContent = () => {
  const { currentUser } = useLetterSystem();

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <Login />
        <Toaster position="top-center" />
      </div>
    );
  }

  const renderDashboard = () => {
    switch (currentUser.role) {
      case 'ADMIN':
        return <AdminDashboard />;
      case 'SECRETARY':
        return <SecretaryDashboard />;
      default:
        return <WorkflowDashboard />;
    }
  };

  return (
    <Layout>
      <div className="p-6 max-w-7xl mx-auto w-full">
        {renderDashboard()}
      </div>
      <Toaster position="top-right" />
    </Layout>
  );
};

const App = () => {
  return (
    <LetterProvider>
      <AppContent />
    </LetterProvider>
  );
};

export default App;