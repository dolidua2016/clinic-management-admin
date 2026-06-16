'use client';

import React from 'react';
import { useAppSelector } from '@/store/hooks';
import { 
  Users, 
  Calendar, 
  DollarSign, 
  Activity, 
  Clock, 
  CheckCircle2, 
  AlertCircle 
} from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAppSelector((state) => state.auth);

  // Mock Overview Stats
  const stats = [
    { name: 'Total Patients', value: '1,248', change: '+12%', type: 'increase', icon: Users, color: 'bg-blue-500' },
    { name: 'Appointments Today', value: '42', change: '+8%', type: 'increase', icon: Calendar, color: 'bg-emerald-500' },
    { name: 'Revenue (Month)', value: '$12,850', change: '-3%', type: 'decrease', icon: DollarSign, color: 'bg-amber-500' },
    { name: 'Avg. Consultation', value: '18 min', change: 'Stable', type: 'stable', icon: Activity, color: 'bg-indigo-500' },
  ];

  // Mock Today's Queue
  const appointments = [
    { id: '1', time: '09:00 AM', patient: 'Arthur Dent', doctor: 'Dr. Sarah Connor', department: 'General Medicine', status: 'Completed' },
    { id: '2', time: '10:30 AM', patient: 'Tricia McMillan', doctor: 'Dr. Sarah Connor', department: 'Pediatrics', status: 'In Progress' },
    { id: '3', time: '11:15 AM', patient: 'Ford Prefect', doctor: 'Dr. Sarah Connor', department: 'Cardiology', status: 'Waiting' },
    { id: '4', time: '02:00 PM', patient: 'Zaphod Beeblebrox', doctor: 'Dr. Sarah Connor', department: 'Neurology', status: 'Scheduled' },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
            Hello, {user?.name || 'Dr. Sarah Connor'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Here is what's happening at the clinic today.
          </p>
        </div>
        <div className="flex gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Clinic Open
          </span>
        </div>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div 
              key={i} 
              className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm flex items-center justify-between"
            >
              <div className="space-y-2">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  {stat.name}
                </span>
                <span className="text-2xl font-bold text-slate-900 dark:text-white block">
                  {stat.value}
                </span>
                <span className={`text-xs font-semibold ${
                  stat.type === 'increase' 
                    ? 'text-emerald-600 dark:text-emerald-400' 
                    : stat.type === 'decrease' 
                      ? 'text-red-600 dark:text-red-400' 
                      : 'text-slate-500'
                }`}>
                  {stat.change}
                </span>
              </div>
              <div className={`h-12 w-12 rounded-lg ${stat.color} text-white flex items-center justify-center shadow-md shadow-slate-900/10`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Grid: Charts & Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* SVG Analytics Chart */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 dark:text-white">Patient Visits Trend</h3>
            <span className="text-xs text-slate-400">Past 7 Days</span>
          </div>
          {/* Simulated chart using custom responsive SVG */}
          <div className="h-64 w-full pt-4">
            <svg viewBox="0 0 500 200" className="w-full h-full text-blue-500" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2"/>
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                </linearGradient>
              </defs>
              {/* Grid lines */}
              <line x1="0" y1="50" x2="500" y2="50" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-800" />
              <line x1="0" y1="100" x2="500" y2="100" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-800" />
              <line x1="0" y1="150" x2="500" y2="150" stroke="#f1f5f9" strokeWidth="1" className="dark:stroke-slate-800" />
              
              {/* Area path */}
              <path 
                d="M 0 170 Q 75 120 150 140 T 300 80 T 450 110 T 500 70 L 500 200 L 0 200 Z" 
                fill="url(#chartGrad)" 
              />
              {/* Stroke line */}
              <path 
                d="M 0 170 Q 75 120 150 140 T 300 80 T 450 110 T 500 70" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="3" 
                strokeLinecap="round"
              />
              
              {/* Highlight dots */}
              <circle cx="150" cy="140" r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
              <circle cx="300" cy="80" r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
              <circle cx="500" cy="70" r="5" fill="#3b82f6" stroke="#ffffff" strokeWidth="2" />
            </svg>
            <div className="flex justify-between text-[10px] text-slate-400 font-medium pt-2">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>

        {/* Appointment queue */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 dark:text-white">Active Queue</h3>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">View All</span>
          </div>

          <div className="space-y-4">
            {appointments.map((appt) => (
              <div 
                key={appt.id}
                className="flex items-start justify-between p-3 rounded-lg bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800/80"
              >
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 leading-none">
                    {appt.patient}
                  </p>
                  <p className="text-xs text-slate-400">
                    {appt.doctor} • {appt.department}
                  </p>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500 font-medium">
                    <Clock className="h-3 w-3" />
                    <span>{appt.time}</span>
                  </div>
                </div>

                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  appt.status === 'Completed'
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/20 dark:text-emerald-400'
                    : appt.status === 'In Progress'
                      ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/20 dark:text-blue-400'
                      : appt.status === 'Waiting'
                        ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400'
                        : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                }`}>
                  {appt.status === 'Completed' && <CheckCircle2 className="h-3.5 w-3.5" />}
                  {appt.status === 'In Progress' && <Activity className="h-3.5 w-3.5 animate-pulse" />}
                  {appt.status === 'Waiting' && <AlertCircle className="h-3.5 w-3.5" />}
                  <span>{appt.status}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
