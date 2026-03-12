import React, { useState } from 'react';
import { useLetterSystem } from '../../context/LetterContext';
import { Card, Button, Input, Select, Badge } from '../ui/Base';
import { 
  FileText, Send, CheckCircle2, 
  Clock, ArrowRight, MessageSquare, 
  ExternalLink, ChevronRight, Mail
} from 'lucide-react';
import { Letter, User } from '../../types';

export const WorkflowDashboard = () => {
  const { letters, currentUser, users, assignLetter, completeTask } = useLetterSystem();
  const [selectedLetter, setSelectedLetter] = useState<Letter | null>(null);
  const [assignTo, setAssignTo] = useState('');
  const [resolution, setResolution] = useState('');
  const [note, setNote] = useState('');

  if (!currentUser) return null;

  const myInbox = letters.filter(l => l.currentHandlerId === currentUser.id);
  const myCompleted = letters.filter(l => 
    l.status === 'COMPLETED' && 
    (l.assignedToManagerId === currentUser.id || 
     l.assignedToDirectorId === currentUser.id || 
     l.assignedToTeamLeaderId === currentUser.id || 
     l.assignedToOfficerId === currentUser.id)
  );

  const getPotentialAssignees = () => {
    if (!currentUser) return [];
    if (currentUser.role === 'MANAGER') {
      return users.filter(u => u.role === 'DIRECTOR');
    }
    if (currentUser.role === 'DIRECTOR') {
      return users.filter(u => u.role === 'TEAM_LEADER' && u.parentId === currentUser.id);
    }
    if (currentUser.role === 'TEAM_LEADER') {
      return users.filter(u => u.role === 'OFFICER' && u.parentId === currentUser.id);
    }
    return [];
  };

  const assignees = getPotentialAssignees();

  const handleAssign = () => {
    if (selectedLetter && assignTo) {
      assignLetter(selectedLetter.id, assignTo, note);
      setSelectedLetter(null);
      setAssignTo('');
      setNote('');
    }
  };

  const handleComplete = () => {
    if (selectedLetter && resolution) {
      completeTask(selectedLetter.id, resolution);
      setSelectedLetter(null);
      setResolution('');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div className="lg:col-span-4 space-y-6">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-indigo-600" />
          Pending Tasks
          <span className="ml-2 text-xs bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full font-bold">
            {myInbox.length}
          </span>
        </h2>
        
        <div className="space-y-3">
          {myInbox.length === 0 ? (
            <Card className="p-8 text-center bg-slate-50 border-dashed">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
              <p className="text-slate-500 font-medium">All caught up!</p>
              <p className="text-xs text-slate-400">No pending letters for your action.</p>
            </Card>
          ) : (
            myInbox.map(letter => (
              <button 
                key={letter.id}
                onClick={() => setSelectedLetter(letter)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  selectedLetter?.id === letter.id 
                  ? 'bg-indigo-50 border-indigo-200 shadow-sm ring-1 ring-indigo-200' 
                  : 'bg-white border-slate-200 hover:border-indigo-200'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">{letter.id}</span>
                  <Badge variant="warning">Awaiting Action</Badge>
                </div>
                <h4 className="font-semibold text-slate-900 line-clamp-1">{letter.title}</h4>
                <p className="text-xs text-slate-500 mt-1">From: {letter.source}</p>
                <div className="mt-4 flex items-center justify-between text-[10px] text-slate-400">
                  <span>Received {new Date(letter.receivedAt).toLocaleDateString()}</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            ))
          )}
        </div>

        {myCompleted.length > 0 && (
          <div className="pt-6">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Recently Involved</h2>
            <div className="space-y-2">
              {myCompleted.slice(0, 5).map(letter => (
                <div key={letter.id} className="p-3 bg-white border border-slate-100 rounded-lg text-xs flex justify-between items-center">
                  <span className="font-medium truncate max-w-[150px]">{letter.title}</span>
                  <Badge variant="success">Completed</Badge>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-8">
        {selectedLetter ? (
          <div className="space-y-6">
            <Card className="overflow-hidden">
              <div className="bg-indigo-600 p-6 text-white">
                <div className="flex justify-between items-center mb-4">
                  <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border bg-white/20 text-white border-none">
                    Reference: {selectedLetter.id}
                  </div>
                  <span className="text-sm text-indigo-100">Received {new Date(selectedLetter.receivedAt).toLocaleString()}</span>
                </div>
                <h1 className="text-2xl font-bold">{selectedLetter.title}</h1>
                <p className="text-indigo-100 mt-2">Source: {selectedLetter.source}</p>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Letter Scan</h3>
                    <div className="aspect-[4/5] bg-slate-100 rounded-lg border-2 border-slate-200 overflow-hidden relative group">
                      <img 
                        src={selectedLetter.scanUrl} 
                        alt="Scanned Letter" 
                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500 opacity-80"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <Button variant="secondary" className="gap-2">
                          <ExternalLink className="w-4 h-4" /> View Fullscreen
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-3">Workflow History</h3>
                    <div className="space-y-4">
                      {selectedLetter.history.map((item, idx) => {
                        const fromUser = users.find(u => u.id === item.fromId);
                        const toUser = users.find(u => u.id === item.toId);
                        return (
                          <div key={item.id} className="flex gap-3 relative">
                            {idx !== selectedLetter.history.length - 1 && (
                              <div className="absolute left-2 top-6 bottom-0 w-px bg-slate-100" />
                            )}
                            <div className={`w-4 h-4 rounded-full border-2 mt-1 z-10 ${
                              item.action === 'TASK_COMPLETED' ? 'bg-emerald-500 border-emerald-200' : 'bg-white border-indigo-200'
                            }`} />
                            <div className="flex-1 pb-4">
                              <p className="text-sm font-medium text-slate-900">
                                {fromUser?.name || 'System'} <span className="text-slate-400 font-normal">to</span> {toUser?.name || 'System'}
                              </p>
                              <p className="text-xs text-slate-500 mt-0.5">{item.action.replace(/_/g, ' ')}</p>
                              {item.note && (
                                <p className="text-xs bg-slate-50 p-2 rounded mt-2 border border-slate-100 italic text-slate-600">
                                  "{item.note}"
                                </p>
                              )}
                              <p className="text-[10px] text-slate-400 mt-1">{new Date(item.timestamp).toLocaleString()}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
                    <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Send className="w-5 h-5 text-indigo-600" />
                      Take Action
                    </h3>

                    {currentUser.role !== 'OFFICER' ? (
                      <div className="space-y-4">
                        <Select 
                          label="Assign To Subordinate"
                          value={assignTo}
                          onChange={setAssignTo}
                          options={[
                            { label: 'Select team member...', value: '' },
                            ...assignees.map(u => ({ label: `${u.name} (${u.role})`, value: u.id }))
                          ]}
                        />
                        <div className="space-y-1.5">
                          <label className="text-sm font-medium text-slate-700">Instructions (Optional)</label>
                          <textarea 
                            className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:ring-2 focus:ring-indigo-500 min-h-[100px]"
                            value={note}
                            onChange={e => setNote(e.target.value)}
                            placeholder="Add instructions for the next person..."
                          />
                        </div>
                        <Button 
                          className="w-full gap-2 h-11" 
                          onClick={handleAssign}
                          disabled={!assignTo}
                        >
                          <ArrowRight className="w-4 h-4" />
                          Forward to {assignees.find(a => a.id === assignTo)?.role.replace('_', ' ') || 'Next Level'}
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <label className="text-sm font-medium text-slate-700">Resolution Details</label>
                          <textarea 
                            className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:ring-2 focus:ring-indigo-500 min-h-[120px]"
                            value={resolution}
                            onChange={e => setResolution(e.target.value)}
                            placeholder="Describe how this matter was resolved..."
                          />
                        </div>
                        <Button 
                          variant="secondary" 
                          className="w-full gap-2 h-11 shadow-lg shadow-emerald-100" 
                          onClick={handleComplete}
                          disabled={!resolution}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          Complete Task & Notify Chain
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ) : (
          <div className="h-full min-h-[400px] flex flex-col items-center justify-center p-12 text-center bg-white rounded-3xl border border-slate-100">
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6">
              <Mail className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-800">Select a letter to view details</h3>
            <p className="text-slate-500 max-w-xs mx-auto mt-2">
              Choose a letter from your pending tasks list on the left to review its history and take action.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};