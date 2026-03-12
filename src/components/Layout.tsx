import React from 'react';
import { useLetterSystem } from '../context/LetterContext';
import { LogOut, LayoutDashboard, Mail, Users, FileText, Bell, Menu, X } from 'lucide-react';
import { Button } from './ui/Base';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser, logout, letters } = useLetterSystem();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  // Filter letters where current user is the handler or involved
  const pendingLettersCount = letters.filter(l => l.currentHandlerId === currentUser?.id).length;

  const NavItem = ({ icon: Icon, label, active = false }: { icon: any, label: string, active?: boolean }) => (
    <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
      active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`}>
      <Icon className="w-5 h-5" />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar Mobile Overlay */}
      {isSidebarOpen && (
        <div className="fixed inset-0 bg-slate-900/50 z-40 lg:hidden" onClick={() => setIsSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 transition-transform lg:relative lg:translate-x-0 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="h-full flex flex-col">
          <div className="p-6 flex items-center gap-3">
            <img 
              src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/df1c1c43-257c-4f9c-b737-0fe2a5eef910/letter-portal-logo-560ce3f6-1773237549695.webp" 
              alt="Logo" 
              className="w-10 h-10 rounded-lg shadow-sm"
            />
            <span className="font-bold text-slate-900 text-lg leading-tight">GovPortal</span>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1">
            <NavItem icon={LayoutDashboard} label="Dashboard" active />
            <NavItem icon={Mail} label="Inbox" />
            {currentUser?.role === 'ADMIN' && <NavItem icon={Users} label="User Management" />}
            <NavItem icon={FileText} label="Reports" />
          </nav>

          <div className="p-4 border-t border-slate-200">
            <div className="bg-slate-50 rounded-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
                {currentUser?.name.charAt(0)}
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-sm font-semibold text-slate-900 truncate">{currentUser?.name}</p>
                <p className="text-xs text-slate-500 capitalize">{currentUser?.role.toLowerCase().replace('_', ' ')}</p>
              </div>
              <button onClick={logout} className="text-slate-400 hover:text-red-500 transition-colors">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-30">
          <button className="lg:hidden p-2 -ml-2 text-slate-600" onClick={() => setIsSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex-1 px-4 lg:flex hidden">
             <h2 className="text-lg font-semibold text-slate-800">
               {currentUser?.role === 'ADMIN' ? 'Administration Panel' : 
                currentUser?.role === 'SECRETARY' ? 'Letter Intake Management' : 
                'Workflow Management System'}
             </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <button className="p-2 rounded-full hover:bg-slate-100 text-slate-600 relative">
                <Bell className="w-5 h-5" />
                {pendingLettersCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                )}
              </button>
            </div>
            <div className="w-px h-6 bg-slate-200 mx-1" />
            <span className="text-sm text-slate-500 font-medium hidden sm:inline">{new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}</span>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};