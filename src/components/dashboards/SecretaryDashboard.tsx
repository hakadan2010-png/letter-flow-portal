import React, { useState } from 'react';
import { useLetterSystem } from '../../context/LetterContext';
import { Card, Button, Input, Select, Badge } from '../ui/Base';
import { FilePlus, Send, History, Mail, AlertCircle } from 'lucide-react';

export const SecretaryDashboard = () => {
  const { createLetter, letters, users } = useLetterSystem();
  const [formData, setFormData] = useState({
    title: '',
    source: '',
    content: ''
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.source) return;
    
    const manager = users.find(u => u.role === 'MANAGER');
    
    createLetter({
      ...formData,
      currentHandlerId: manager?.id || 'SYSTEM',
      scanUrl: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/df1c1c43-257c-4f9c-b737-0fe2a5eef910/sample-letter-scan-0293f391-1773237550254.webp'
    });
    
    setFormData({ title: '', source: '', content: '' });
  };

  const manager = users.find(u => u.role === 'MANAGER');

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Incoming Letters</h1>
          <p className="text-slate-500">Scan and register incoming organizational correspondence.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="p-6 h-fit">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <FilePlus className="w-5 h-5 text-indigo-600" />
            Register New Letter
          </h3>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Letter Title / Subject</label>
              <Input 
                value={formData.title} 
                onChange={e => setFormData({...formData, title: e.target.value})} 
                placeholder="e.g. Budget Request Q3" 
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Origin Organization</label>
              <Input 
                value={formData.source} 
                onChange={e => setFormData({...formData, source: e.target.value})} 
                placeholder="e.g. Ministry of Finance" 
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-slate-700">Summary / Notes</label>
              <textarea 
                className="w-full rounded-lg border border-slate-200 p-3 text-sm focus:ring-2 focus:ring-indigo-500 min-h-[100px]"
                value={formData.content} 
                onChange={e => setFormData({...formData, content: e.target.value})} 
                placeholder="Brief description of the letter content..."
              />
            </div>

            <div className="p-3 bg-amber-50 rounded-lg flex gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
              <p className="text-xs text-amber-700">
                Registering this letter will automatically assign it to <b>{manager?.name || 'the Manager'}</b> for review.
              </p>
            </div>

            <Button type="submit" className="w-full" disabled={!formData.title || !formData.source}>
              Register & Assign
            </Button>
          </form>
        </Card>

        <Card className="lg:col-span-2 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <History className="w-5 h-5 text-indigo-600" />
              Recent Intake
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {letters.length === 0 ? (
              <div className="p-12 text-center text-slate-400">
                <Mail className="w-12 h-12 mx-auto mb-4 opacity-20" />
                <p>No letters registered yet today.</p>
              </div>
            ) : (
              letters.map(letter => (
                <div key={letter.id} className="p-4 hover:bg-slate-50 transition-colors flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
                      <img src={letter.scanUrl} alt="scan" className="w-full h-full object-cover opacity-50" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-900">{letter.title}</h4>
                      <p className="text-xs text-slate-500">From: {letter.source} • Ref: {letter.id}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={letter.status === 'COMPLETED' ? 'success' : 'info'}>
                      {letter.status.replace(/_/g, ' ')}
                    </Badge>
                    <p className="text-[10px] text-slate-400 mt-1">{new Date(letter.receivedAt).toLocaleString()}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};