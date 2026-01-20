
import React, { useState } from 'react';
import { MetaAccount } from '../types';
import { Plus, Trash2, Key, User, Landmark, ExternalLink } from 'lucide-react';

interface AccountManagerProps {
  accounts: MetaAccount[];
  setAccounts: React.Dispatch<React.SetStateAction<MetaAccount[]>>;
}

const AccountManager: React.FC<AccountManagerProps> = ({ accounts, setAccounts }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Omit<MetaAccount, 'id'>>({
    name: '',
    accessToken: '',
    adAccountId: ''
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.accessToken || !formData.adAccountId) return;
    
    setAccounts([...accounts, { ...formData, id: crypto.randomUUID() }]);
    setFormData({ name: '', accessToken: '', adAccountId: '' });
    setIsAdding(false);
  };

  const removeAccount = (id: string) => {
    setAccounts(accounts.filter(a => a.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Connected Accounts</h3>
          <p className="text-sm text-slate-500">Add profiles from different social accounts using their access tokens.</p>
        </div>
        <button 
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          {isAdding ? 'Cancel' : <><Plus size={18} /> Add Account</>}
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleAdd} className="bg-white p-8 rounded-2xl border-2 border-blue-100 shadow-lg space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <User size={16} /> Internal Label
              </label>
              <input 
                required
                type="text" 
                placeholder="e.g. My Profile - Fashion Client"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Landmark size={16} /> Ad Account ID
              </label>
              <input 
                required
                type="text" 
                placeholder="act_123456789"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                value={formData.adAccountId}
                onChange={e => setFormData({...formData, adAccountId: e.target.value})}
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <Key size={16} /> User Access Token
              </label>
              <input 
                required
                type="password" 
                placeholder="EAA..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono"
                value={formData.accessToken}
                onChange={e => setFormData({...formData, accessToken: e.target.value})}
              />
              <p className="text-xs text-slate-400">Tokens are stored locally in your browser and never transmitted to our servers.</p>
            </div>
          </div>
          <button type="submit" className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all">
            Save Account Connection
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4">
        {accounts.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-slate-200 rounded-2xl">
            <p className="text-slate-400">No accounts configured yet.</p>
          </div>
        ) : (
          accounts.map(acc => (
            <div key={acc.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between group hover:border-blue-200 transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 font-bold">
                  {acc.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{acc.name}</h4>
                  <p className="text-sm text-slate-500 font-mono">{acc.adAccountId}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <a 
                  href={`https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=${acc.adAccountId.replace('act_', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                  title="Open in Meta Ads Manager"
                >
                  <ExternalLink size={20} />
                </a>
                <button 
                  onClick={() => removeAccount(acc.id)}
                  className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                  title="Remove Connection"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AccountManager;
