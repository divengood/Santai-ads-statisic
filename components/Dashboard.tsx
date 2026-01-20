
import React, { useMemo, useState } from 'react';
import { AdInsights } from '../types';
import StatsCard from './StatsCard';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Cell, PieChart, Pie, Legend 
} from 'recharts';
import { DollarSign, Eye, MousePointer2, Target, TrendingUp, AlertCircle } from 'lucide-react';
import InsightsSection from './InsightsSection';

interface DashboardProps {
  data: AdInsights[];
  loading: boolean;
  onEmpty: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ data, loading, onEmpty }) => {
  const [selectedAccount, setSelectedAccount] = useState<string | 'all'>('all');

  const filteredData = useMemo(() => {
    if (selectedAccount === 'all') return data;
    return data.filter(d => d.account_id === selectedAccount);
  }, [data, selectedAccount]);

  const totals = useMemo(() => {
    return filteredData.reduce((acc, curr) => ({
      spend: acc.spend + curr.spend,
      impressions: acc.impressions + curr.impressions,
      clicks: acc.clicks + curr.clicks,
      conversions: acc.conversions + curr.conversions,
      roas: acc.roas + curr.roas,
    }), { spend: 0, impressions: 0, clicks: 0, conversions: 0, roas: 0 });
  }, [filteredData]);

  const avgRoas = filteredData.length > 0 ? totals.roas / filteredData.length : 0;
  const avgCtr = totals.impressions > 0 ? (totals.clicks / totals.impressions) * 100 : 0;

  if (!loading && data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="bg-slate-100 p-6 rounded-full mb-4">
          <AlertCircle size={48} className="text-slate-400" />
        </div>
        <h3 className="text-xl font-bold text-slate-800 mb-2">No accounts connected</h3>
        <p className="text-slate-500 max-w-sm mb-6">
          Start by adding your Meta Ads account IDs and access tokens to see aggregated lifetime statistics.
        </p>
        <button 
          onClick={onEmpty}
          className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all"
        >
          Add First Account
        </button>
      </div>
    );
  }

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Filtering */}
      <div className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <span className="text-sm font-medium text-slate-500">Breakdown by:</span>
        <select 
          value={selectedAccount} 
          onChange={(e) => setSelectedAccount(e.target.value)}
          className="bg-slate-50 border border-slate-200 text-sm rounded-lg p-2 focus:ring-2 focus:ring-blue-500 outline-none"
        >
          <option value="all">All Accounts Aggregated</option>
          {data.map(acc => (
            <option key={acc.account_id} value={acc.account_id}>{acc.account_name}</option>
          ))}
        </select>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          label="Total Spend" 
          value={`$${totals.spend.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} 
          icon={<DollarSign className="text-blue-600" />}
          trend="+12%" 
        />
        <StatsCard 
          label="Conversions" 
          value={totals.conversions.toLocaleString()} 
          icon={<Target className="text-emerald-600" />}
          trend="+5.4%" 
        />
        <StatsCard 
          label="Avg. ROAS" 
          value={`${avgRoas.toFixed(2)}x`} 
          icon={<TrendingUp className="text-amber-600" />}
          trend="+0.2" 
        />
        <StatsCard 
          label="Clicks" 
          value={totals.clicks.toLocaleString()} 
          icon={<MousePointer2 className="text-indigo-600" />}
          trend="+8.1%" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
            Spend Comparison <span className="text-xs font-normal text-slate-400">(by account)</span>
          </h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="account_name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                />
                <Bar dataKey="spend" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Breakdown Circle */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Efficiency Distribution</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="conversions"
                  nameKey="account_name"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
             <div className="flex justify-between text-sm">
               <span className="text-slate-500">Aggregated CTR</span>
               <span className="font-semibold">{avgCtr.toFixed(2)}%</span>
             </div>
             <div className="flex justify-between text-sm">
               <span className="text-slate-500">Impressions</span>
               <span className="font-semibold">{totals.impressions.toLocaleString()}</span>
             </div>
          </div>
        </div>
      </div>

      {/* AI Insights Section */}
      <InsightsSection data={data} />

      {/* Detailed Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold">Raw Breakdown</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Account Name</th>
                <th className="px-6 py-4">Spend</th>
                <th className="px-6 py-4">ROAS</th>
                <th className="px-6 py-4">CTR</th>
                <th className="px-6 py-4">CPC</th>
                <th className="px-6 py-4">Conversions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.map((row) => (
                <tr key={row.account_id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">{row.account_name}</td>
                  <td className="px-6 py-4">${row.spend.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-md text-xs font-bold ${row.roas >= 2 ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {row.roas.toFixed(2)}x
                    </span>
                  </td>
                  <td className="px-6 py-4">{row.ctr.toFixed(2)}%</td>
                  <td className="px-6 py-4">${row.cpc.toFixed(2)}</td>
                  <td className="px-6 py-4 font-semibold">{row.conversions}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
