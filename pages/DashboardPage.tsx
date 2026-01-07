
import React from 'react';
import { MOCK_PATIENTS } from '../constants';

const DashboardPage: React.FC = () => {
  return (
    <div className="space-y-10 animate-in fade-in duration-700 max-w-7xl mx-auto">
      <header className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">Live Insights</h1>
          <p className="text-slate-500 font-medium">Monitoring 12 active modules across facility nodes.</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs font-bold">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
            Real-time Sync Active
          </div>
        </div>
      </header>

      {/* Stats Cards - New Glass Style */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Patient Density', value: '124', change: '+2%', color: 'border-indigo-500/30' },
          { label: 'System Load', value: '14%', change: 'Low', color: 'border-emerald-500/30' },
          { label: 'AI Confidence', value: '98.4%', change: 'Optimal', color: 'border-purple-500/30' },
          { label: 'Active Alerts', value: '03', change: '-12%', color: 'border-rose-500/30' },
        ].map((stat, i) => (
          <div key={i} className={`glass-card p-8 rounded-[2rem] border-l-4 ${stat.color} transition-transform hover:-translate-y-1`}>
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-4">{stat.label}</h3>
            <div className="flex items-baseline gap-3">
              <p className="text-3xl font-extrabold text-white">{stat.value}</p>
              <span className="text-[10px] font-bold text-slate-400 uppercase">{stat.change}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Table Section */}
        <div className="lg:col-span-2 glass-card rounded-[2.5rem] overflow-hidden border-white/5">
          <div className="p-8 border-b border-white/5 flex justify-between items-center">
            <h2 className="text-xl font-bold">Recent Node Activity</h2>
            <button className="text-xs font-bold text-indigo-400 hover:text-indigo-300">View History</button>
          </div>
          <div className="p-8 pt-0">
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-500 text-[10px] font-bold uppercase tracking-widest border-b border-white/5">
                  <th className="py-6">Subject Entity</th>
                  <th className="py-6">Condition</th>
                  <th className="py-6">Pulse Status</th>
                  <th className="py-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {MOCK_PATIENTS.map((p) => (
                  <tr key={p.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-indigo-600/10 flex items-center justify-center font-bold text-indigo-400 text-xs">
                          {p.name[0]}
                        </div>
                        <div>
                          <p className="font-bold text-slate-200">{p.name}</p>
                          <p className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter">REF: {p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-6 text-sm text-slate-400">{p.condition}</td>
                    <td className="py-6">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-1 bg-slate-800 rounded-full overflow-hidden">
                          <div className={`h-full ${p.status === 'Critical' ? 'w-full bg-rose-500' : 'w-2/3 bg-indigo-500'}`}></div>
                        </div>
                        <span className="text-[10px] font-bold text-slate-500">{p.status}</span>
                      </div>
                    </td>
                    <td className="py-6 text-right">
                      <button className="px-4 py-1.5 rounded-full border border-white/10 text-[10px] font-bold hover:bg-white/10 transition-colors uppercase">Details</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Intelligence Side */}
        <div className="space-y-8">
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-[-20%] right-[-20%] w-40 h-40 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform"></div>
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <span>🧠</span> AI Diagnostic
            </h2>
            <div className="space-y-4">
              <div className="bg-black/20 backdrop-blur-md p-5 rounded-2xl border border-white/10">
                <p className="text-[10px] font-extrabold uppercase text-indigo-200 tracking-widest mb-1">Observation</p>
                <p className="text-sm leading-relaxed font-medium">Anomaly detected in Room 402. Vitals show potential early-onset sepsis markers.</p>
              </div>
              <button className="w-full bg-white text-indigo-700 py-4 rounded-2xl text-sm font-extrabold transition-all hover:bg-indigo-50 shadow-xl">
                Verify Data Node
              </button>
            </div>
          </div>

          <div className="glass-card p-8 rounded-[2.5rem]">
            <h2 className="text-lg font-bold mb-6">System Health</h2>
            <div className="space-y-6">
              {[
                { label: 'Database latency', value: '4ms', color: 'bg-indigo-500' },
                { label: 'AI Processing', value: '1.2s', color: 'bg-purple-500' },
                { label: 'Network Integrity', value: '99.9%', color: 'bg-emerald-500' },
              ].map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-slate-500">
                    <span>{item.label}</span>
                    <span>{item.value}</span>
                  </div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} w-3/4`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
