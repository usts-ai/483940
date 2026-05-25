import React from "react";
import { motion } from "framer-motion";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar,
  Legend,
} from "recharts";
import { activiteSemaine, repartitionPathologies, occupationMensuelle } from "../data/mockData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-lg p-3 rounded-xl shadow-xl border border-slate-100">
        <p className="text-sm font-semibold text-slate-700 mb-1">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs text-slate-500">
            <span className="inline-block w-2 h-2 rounded-full mr-2" style={{ backgroundColor: entry.color }} />
            {entry.name} : <span className="font-semibold text-slate-700">{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export const ActivityChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Activite de la semaine</h3>
          <p className="text-sm text-slate-400">Soins, visites et incidents</p>
        </div>
        <div className="flex gap-4 text-xs">
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-teal-400" /> Soins</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-violet-400" /> Visites</span>
          <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-rose-400" /> Incidents</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={activiteSemaine}>
          <defs>
            <linearGradient id="colorSoins" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorVisites" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="jour" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <YAxis axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} />
          <Area type="monotone" dataKey="soins" stroke="#14b8a6" strokeWidth={2.5} fill="url(#colorSoins)" name="Soins" />
          <Area type="monotone" dataKey="visites" stroke="#8b5cf6" strokeWidth={2.5} fill="url(#colorVisites)" name="Visites" />
          <Area type="monotone" dataKey="incidents" stroke="#f43f5e" strokeWidth={2} fill="transparent" name="Incidents" />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export const PathologieChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100"
    >
      <h3 className="text-lg font-bold text-slate-800 mb-1">Repartition des pathologies</h3>
      <p className="text-sm text-slate-400 mb-4">Par nombre de residents</p>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={repartitionPathologies}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={4}
            dataKey="value"
          >
            {repartitionPathologies.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            verticalAlign="bottom"
            iconType="circle"
            iconSize={8}
            formatter={(value: string) => <span className="text-xs text-slate-600">{value}</span>}
          />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export const OccupationChart: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100"
    >
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-2">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Taux d&apos;occupation</h3>
          <p className="text-sm text-slate-400">Evolution sur 12 mois</p>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-emerald-50 text-emerald-600 self-start">
          Moyenne : 94%
        </span>
      </div>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={occupationMensuelle} barSize={20}>
          <defs>
            <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#5eead4" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
          <XAxis dataKey="mois" axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <YAxis domain={[80, 100]} axisLine={false} tickLine={false} tick={{ fill: "#94a3b8", fontSize: 12 }} />
          <Tooltip content={<CustomTooltip />} />
          <Bar dataKey="taux" fill="url(#barGradient)" radius={[8, 8, 0, 0]} name="Taux (%)" />
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};
