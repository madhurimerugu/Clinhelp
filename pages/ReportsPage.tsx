
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { MOCK_TRENDS } from '../constants';

const ReportsPage: React.FC = () => {
  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

  const distributionData = [
    { name: 'Stable', value: 45 },
    { name: 'Monitoring', value: 30 },
    { name: 'Critical', value: 15 },
    { name: 'Recovering', value: 10 },
  ];

  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-500 pb-12">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white transition-colors">Clinical Insights</h1>
          <p className="text-slate-500 dark:text-slate-400 transition-colors">Statistical analysis of patient outcomes and metrics.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 px-4 py-2 rounded-lg text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            Download PDF
          </button>
          <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-indigo-700 shadow-md transition-all active:scale-95">
            Generate New Report
          </button>
        </div>
      </header>

      {/* Main Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Trend Analysis */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-800 dark:text-white">Glucose Level Trends (Aggregate)</h3>
            <select className="text-xs bg-slate-50 dark:bg-slate-800 border-none rounded p-1 text-slate-500 dark:text-slate-400 focus:ring-0">
              <option>Last 6 Months</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_TRENDS}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', backgroundColor: '#fff', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}}
                />
                <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl text-xs text-indigo-700 dark:text-indigo-400 leading-relaxed transition-colors">
            <strong>AI Note:</strong> Significant 12% increase in average glucose levels observed in Q2. Correlation suggests adjustment in dietary protocols for Ward 4.
          </div>
        </div>

        {/* Patient Status Distribution */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
          <h3 className="font-bold text-slate-800 dark:text-white mb-6">Patient Status Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={distributionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#475569', fontSize: 12, fontWeight: 600}} width={100} />
                <Tooltip cursor={{fill: 'transparent'}} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-4 mt-6">
            {distributionData.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{backgroundColor: COLORS[i]}}></div>
                <span className="text-xs font-bold text-slate-600 dark:text-slate-400">{item.name}</span>
                <span className="text-xs text-slate-400 dark:text-slate-500 ml-auto">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Comparative Metrics */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
        <h3 className="font-bold text-slate-800 dark:text-white mb-8">Clinical Key Performance Indicators (KPIs)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { label: 'Avg Length of Stay', value: '4.2 Days', target: '4.0 Target', trend: 'down' },
            { label: 'Readmission Rate', value: '8.4%', target: '10% Target', trend: 'down' },
            { label: 'Patient Satisfaction', value: '4.8/5', target: '4.5 Target', trend: 'up' },
          ].map((kpi, i) => (
            <div key={i} className="text-center">
              <p className="text-sm text-slate-400 dark:text-slate-500 font-bold uppercase tracking-widest mb-2 transition-colors">{kpi.label}</p>
              <p className="text-4xl font-bold text-slate-800 dark:text-white mb-1 transition-colors">{kpi.value}</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs text-slate-400 dark:text-slate-500">{kpi.target}</span>
                <span className={`text-xs font-bold ${kpi.trend === 'up' ? 'text-green-500' : 'text-blue-500 dark:text-indigo-400'}`}>
                  {kpi.trend === 'up' ? '▲ Improving' : '▼ Optimizing'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ReportsPage;
