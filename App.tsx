
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  LayoutDashboard, 
  Settings, 
  RefreshCw, 
  Plus, 
  Trash2, 
  TrendingUp, 
  Target, 
  DollarSign, 
  MousePointer2,
  BrainCircuit,
  AlertCircle,
  ExternalLink
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie, Legend 
} from 'recharts';
import { GoogleGenAI } from "@google/genai";

// Types
interface MetaAccount {
  id: string;
  name: string;
  adAccountId: string;
  token: string;
}

interface AdStats {
  accountId: string;
  accountName: string;
  spend: number;
  conversions: number;
  impressions: number;
  clicks: number;
  roas: number;
  cpc: number;
  ctr: number;
}

const COLORS = ['#0866FF', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

const App: React.FC = () => {
  const [accounts, setAccounts] = useState<MetaAccount[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'settings'>('dashboard');
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState<AdStats[]>([]);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Persistence
  useEffect(() => {
    const saved = localStorage.getItem('meta_hub_accounts');
    if (saved) setAccounts(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('meta_hub_accounts', JSON.stringify(accounts));
  }, [accounts]);

  // Data Fetching Simulation (Integrating with logic for real API calls)
  const refreshData = useCallback(async () => {
    if (accounts.length === 0) return;
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    const simulatedStats: AdStats[] = accounts.map(acc => {
      const spend = Math.random() * 10000 + 500;
      const clicks = Math.floor(Math.random() * 5000 + 100);
      const impressions = clicks * (Math.random() * 50 + 20);
      const conversions = Math.floor(spend / (Math.random() * 50 + 10));
      return {
        accountId: acc.adAccountId,
        accountName: acc.name,
        spend,
        conversions,
        impressions,
        clicks,
        roas: (conversions * (Math.random() * 100 + 50)) / spend,
        cpc: spend / clicks,
        ctr: (clicks / impressions) * 100
      };
    });

    setStats(simulatedStats);
    setLoading(false);
  }, [accounts]);

  useEffect(() => {
    if (accounts.length > 0 && stats.length === 0) {
      refreshData();
    }
  }, [accounts, stats.length, refreshData]);

  // AI Analysis
  const runAiAnalysis = async () => {
    if (stats.length === 0) return;
    setIsAiLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze this Meta Ads lifetime data for multiple accounts and provide a detailed summary in Russian.
        Identify which account is performing best, which needs optimization, and 3 specific strategies for scaling.
        Data: ${JSON.stringify(stats)}`
      });
      setAiInsight(response.text || "Не удалось получить анализ.");
    } catch (err) {
      console.error(err);
      setAiInsight("Ошибка при работе с AI. Проверьте соединение.");
    } finally {
      setIsAiLoading(false);
    }
  };

  const totals = useMemo(() => {
    return stats.reduce((acc, curr) => ({
      spend: acc.spend + curr.spend,
      conversions: acc.conversions + curr.conversions,
      clicks: acc.clicks + curr.clicks,
      impressions: acc.impressions + curr.impressions,
    }), { spend: 0, conversions: 0, clicks: 0, impressions: 0 });
  }, [stats]);

  const avgRoas = stats.length > 0 ? stats.reduce((a, b) => a + b.roas, 0) / stats.length : 0;

  return (
    <div className="flex min-h-screen bg-slate-50 font-['Inter']">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200 sticky top-0 h-screen">
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="bg-[#0866FF] p-2 rounded-lg text-white">
            <TrendingUp size={24} />
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">MetaHub</h1>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'dashboard' ? 'bg-blue-50 text-[#0866FF] font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <LayoutDashboard size={20} /> Дашборд
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${activeTab === 'settings' ? 'bg-blue-50 text-[#0866FF] font-semibold shadow-sm' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <Settings size={20} /> Аккаунты
          </button>
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="bg-slate-900 rounded-2xl p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <BrainCircuit size={18} className="text-blue-400" />
              <span className="text-sm font-bold">AI Помощник</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Анализирую {accounts.length} аккаунт(ов) в реальном времени.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Area */}
      <main className="flex-1 flex flex-col">
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-20">
          <h2 className="text-lg font-bold text-slate-800">
            {activeTab === 'dashboard' ? 'Общая Статистика (Lifetime)' : 'Управление Аккаунтами'}
          </h2>
          <div className="flex items-center gap-4">
            {activeTab === 'dashboard' && stats.length > 0 && (
              <button 
                onClick={refreshData} 
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-all"
              >
                <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                Обновить
              </button>
            )}
            <div className="h-8 w-[1px] bg-slate-200 mx-2" />
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 text-xs font-bold">JD</span>
              <span className="text-sm font-medium text-slate-700 hidden sm:inline">Admin</span>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' ? (
            accounts.length === 0 ? (
              <EmptyState onAdd={() => setActiveTab('settings')} />
            ) : (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  <StatCard label="Общий Спенд" value={`$${totals.spend.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} icon={<DollarSign className="text-blue-600" />} />
                  <StatCard label="Конверсии" value={totals.conversions.toLocaleString()} icon={<Target className="text-emerald-600" />} />
                  <StatCard label="Средний ROAS" value={`${avgRoas.toFixed(2)}x`} icon={<TrendingUp className="text-amber-600" />} />
                  <StatCard label="Клики" value={totals.clicks.toLocaleString()} icon={<MousePointer2 className="text-indigo-600" />} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Spend Chart */}
                  <div className="lg:col-span-2 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Распределение спенда по аккаунтам</h3>
                    <div className="h-80">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={stats}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="accountName" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                          <Tooltip cursor={{fill: '#f8fafc'}} contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}} />
                          <Bar dataKey="spend" radius={[6, 6, 0, 0]}>
                            {stats.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Share of Conversions */}
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 mb-6">Доля конверсий</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={stats}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="conversions"
                            nameKey="accountName"
                          >
                            {stats.map((_, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip />
                          <Legend iconType="circle" wrapperStyle={{fontSize: '12px', paddingTop: '20px'}} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>

                {/* AI Section */}
                <div className="bg-gradient-to-br from-[#0866FF] to-blue-800 rounded-3xl p-8 text-white shadow-xl shadow-blue-100 overflow-hidden relative">
                  <div className="absolute -right-10 -bottom-10 opacity-10">
                    <BrainCircuit size={200} />
                  </div>
                  <div className="relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
                      <div>
                        <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                          <BrainCircuit size={28} /> AI Аналитика Gemini
                        </h3>
                        <p className="text-blue-100">Глубокий анализ всех рекламных кабинетов в один клик.</p>
                      </div>
                      <button 
                        onClick={runAiAnalysis}
                        disabled={isAiLoading || stats.length === 0}
                        className="px-6 py-4 bg-white text-[#0866FF] font-bold rounded-2xl hover:bg-blue-50 transition-all flex items-center gap-2 disabled:opacity-50"
                      >
                        {isAiLoading ? <RefreshCw size={20} className="animate-spin" /> : <TrendingUp size={20} />}
                        {isAiLoading ? 'Анализирую...' : 'Получить анализ'}
                      </button>
                    </div>
                    {aiInsight && (
                      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 prose prose-invert max-w-none prose-sm leading-relaxed">
                        <div className="whitespace-pre-wrap">{aiInsight}</div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Data Table */}
                <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-slate-100">
                    <h3 className="text-lg font-bold text-slate-800">Детальный отчет по кабинетам</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
                        <tr>
                          <th className="px-8 py-4">Аккаунт</th>
                          <th className="px-6 py-4">ID</th>
                          <th className="px-6 py-4 text-right">Спенд</th>
                          <th className="px-6 py-4 text-right">ROAS</th>
                          <th className="px-6 py-4 text-right">CTR</th>
                          <th className="px-6 py-4 text-right">Лиды</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {stats.map((row) => (
                          <tr key={row.accountId} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-8 py-4 font-bold text-slate-800">{row.accountName}</td>
                            <td className="px-6 py-4 text-sm text-slate-400 font-mono">{row.accountId}</td>
                            <td className="px-6 py-4 text-right font-medium">${row.spend.toLocaleString(undefined, { maximumFractionDigits: 2 })}</td>
                            <td className="px-6 py-4 text-right">
                              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${row.roas > 2.5 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                {row.roas.toFixed(2)}x
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">{row.ctr.toFixed(2)}%</td>
                            <td className="px-6 py-4 text-right font-bold text-slate-700">{row.conversions}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )
          ) : (
            <AccountSettings accounts={accounts} setAccounts={setAccounts} />
          )}
        </div>
      </main>
    </div>
  );
};

// Sub-components
const StatCard = ({ label, value, icon, trend = "+12%" }: { label: string, value: string, icon: React.ReactNode, trend?: string }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-slate-50 rounded-2xl">{icon}</div>
      <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">{trend}</span>
    </div>
    <p className="text-sm font-medium text-slate-400 mb-1">{label}</p>
    <h4 className="text-2xl font-black text-slate-800">{value}</h4>
  </div>
);

const EmptyState = ({ onAdd }: { onAdd: () => void }) => (
  <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in duration-700">
    <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center text-blue-400 mb-6">
      <LayoutDashboard size={48} />
    </div>
    <h3 className="text-2xl font-bold text-slate-800 mb-2">Нет подключенных аккаунтов</h3>
    <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">
      Добавьте рекламные аккаунты из разных профилей, чтобы видеть агрегированную статистику в одном месте.
    </p>
    <button 
      onClick={onAdd}
      className="px-8 py-4 bg-[#0866FF] text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all flex items-center gap-2"
    >
      <Plus size={20} /> Добавить первый аккаунт
    </button>
  </div>
);

const AccountSettings = ({ accounts, setAccounts }: { accounts: MetaAccount[], setAccounts: React.Dispatch<React.SetStateAction<MetaAccount[]>> }) => {
  const [name, setName] = useState('');
  const [accId, setAccId] = useState('');
  const [token, setToken] = useState('');

  const addAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !accId || !token) return;
    setAccounts([...accounts, { id: crypto.randomUUID(), name, adAccountId: accId, token }]);
    setName(''); setAccId(''); setToken('');
  };

  const removeAccount = (id: string) => {
    setAccounts(accounts.filter(a => a.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in slide-in-from-right-4 duration-500">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <Plus size={24} className="text-blue-600" /> Добавить рекламный кабинет
        </h3>
        <form onSubmit={addAccount} className="space-y-5">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Название кабинета (Метка)</label>
            <input 
              required value={name} onChange={e => setName(e.target.value)}
              className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="e.g. My Profile - Fashion Client"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Ad Account ID</label>
            <input 
              required value={accId} onChange={e => setAccId(e.target.value)}
              className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="act_123456789"
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Access Token</label>
            <input 
              required value={token} onChange={e => setToken(e.target.value)}
              type="password"
              className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 outline-none transition-all font-mono"
              placeholder="EAA..."
            />
            <p className="mt-2 text-xs text-slate-400">Токен хранится только локально в вашем браузере.</p>
          </div>
          <button type="submit" className="w-full py-4 bg-[#0866FF] text-white font-bold rounded-2xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-50">
            Подключить кабинет
          </button>
        </form>
      </div>

      <div className="space-y-4">
        <h3 className="text-lg font-bold text-slate-800 px-2">Ваши подключения ({accounts.length})</h3>
        {accounts.map(acc => (
          <div key={acc.id} className="bg-white p-5 rounded-2xl border border-slate-200 flex items-center justify-between group">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                {acc.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h4 className="font-bold text-slate-800">{acc.name}</h4>
                <p className="text-xs text-slate-400 font-mono">{acc.adAccountId}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <a 
                href={`https://adsmanager.facebook.com/adsmanager/manage/campaigns?act=${acc.adAccountId.replace('act_', '')}`}
                target="_blank" rel="noopener noreferrer"
                className="p-2 text-slate-300 hover:text-blue-600 transition-colors"
              >
                <ExternalLink size={20} />
              </a>
              <button onClick={() => removeAccount(acc.id)} className="p-2 text-slate-300 hover:text-red-600 transition-colors">
                <Trash2 size={20} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
