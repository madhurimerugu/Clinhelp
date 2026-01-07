
import React, { useState } from 'react';
import { MOCK_PATIENTS } from '../constants';
import { Patient } from '../types';

const PatientDataPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(MOCK_PATIENTS[0]);

  const filteredPatients = MOCK_PATIENTS.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col space-y-6 animate-in slide-in-from-bottom-4 duration-500">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 dark:text-white transition-colors">Patient Database</h1>
          <p className="text-slate-500 dark:text-slate-400 transition-colors">Access comprehensive electronic health records.</p>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Search name, ID, or condition..."
            className="pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none w-full md:w-80 text-slate-700 dark:text-slate-200 transition-colors"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <span className="absolute left-3 top-2.5 text-slate-400">🔍</span>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 flex-1">
        {/* Patient List */}
        <div className="lg:col-span-1 bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col overflow-hidden transition-colors">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Directory</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            {filteredPatients.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedPatient(p)}
                className={`w-full p-4 flex items-center gap-3 border-b border-slate-50 dark:border-slate-800 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800 ${
                  selectedPatient?.id === p.id ? 'bg-indigo-50 dark:bg-indigo-900/30 border-r-4 border-indigo-500' : ''
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-indigo-600 dark:text-indigo-400">
                  {p.name[0]}
                </div>
                <div className="text-left">
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{p.name}</p>
                  <p className="text-xs text-slate-400">{p.id}</p>
                </div>
              </button>
            ))}
          </div>
          <button className="p-4 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-400 text-sm font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/60 transition-colors">
            + Add New Patient
          </button>
        </div>

        {/* Patient Detail View */}
        <div className="lg:col-span-3 space-y-6">
          {selectedPatient ? (
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row gap-8 items-start transition-colors">
                <div className="w-24 h-24 rounded-2xl bg-indigo-100 dark:bg-indigo-900 flex items-center justify-center text-4xl text-indigo-600 dark:text-indigo-400 font-bold shadow-inner transition-colors">
                  {selectedPatient.name[0]}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 mb-2">
                    <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{selectedPatient.name}</h2>
                    <span className="px-3 py-1 bg-slate-100 dark:bg-slate-800 rounded-full text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                      {selectedPatient.id}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-4">
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Age / Gender</p>
                      <p className="text-slate-700 dark:text-slate-300">{selectedPatient.age} / {selectedPatient.gender}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Blood Type</p>
                      <p className="text-slate-700 dark:text-slate-300">{selectedPatient.bloodType}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Last Visit</p>
                      <p className="text-slate-700 dark:text-slate-300">{selectedPatient.lastVisit}</p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-400 uppercase font-bold">Condition</p>
                      <p className="text-slate-700 dark:text-indigo-400 font-semibold">{selectedPatient.condition}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Patient Vitals Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Heart Rate', value: `${selectedPatient.vitals.heartRate} bpm`, sub: '60-100 Normal', color: 'text-rose-500' },
                  { label: 'Blood Pressure', value: selectedPatient.vitals.bloodPressure, sub: '120/80 mmHg', color: 'text-indigo-500 dark:text-indigo-400' },
                  { label: 'O2 Saturation', value: `${selectedPatient.vitals.oxygen}%`, sub: '95-100% Normal', color: 'text-blue-500 dark:text-blue-400' },
                  { label: 'Temperature', value: `${selectedPatient.vitals.temperature}°F`, sub: '98.6°F Normal', color: 'text-orange-500' },
                ].map((v, i) => (
                  <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
                    <p className="text-xs font-bold text-slate-400 uppercase mb-2">{v.label}</p>
                    <p className={`text-xl font-bold ${v.color}`}>{v.value}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{v.sub}</p>
                  </div>
                ))}
              </div>

              {/* Medical History & Notes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
                  <h3 className="font-bold text-slate-800 dark:text-white mb-4">Medication History</h3>
                  <ul className="space-y-3">
                    {['Lisinopril 10mg - QD', 'Metformin 500mg - BID', 'Aspirin 81mg - Daily'].map((med, i) => (
                      <li key={i} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-sm text-slate-600 dark:text-slate-400">
                        <span className="text-green-500">💊</span> {med}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 transition-colors">
                  <h3 className="font-bold text-slate-800 dark:text-white mb-4">Clinical Notes</h3>
                  <textarea 
                    className="w-full h-32 p-3 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl text-sm text-slate-600 dark:text-slate-300 focus:outline-none focus:ring-1 focus:ring-indigo-300"
                    placeholder="Enter new observation note..."
                  />
                  <div className="mt-3 flex justify-end">
                    <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-indigo-700 shadow-md">
                      Save Notes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-full flex items-center justify-center text-slate-400 italic">
              Select a patient from the list to view their data.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientDataPage;
