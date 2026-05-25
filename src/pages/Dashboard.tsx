import React from "react";
import { motion } from "framer-motion";
import StatsCard from "../components/StatsCard";
import { ActivityChart, PathologieChart, OccupationChart } from "../components/Charts";
import CareTimeline from "../components/CareTimeline";
import ResidentsList from "../components/ResidentsList";
import StaffWidget from "../components/StaffWidget";
import AlertsWidget from "../components/AlertsWidget";
import QuickActions from "../components/QuickActions";
import { statsGlobales } from "../data/mockData";

const Dashboard: React.FC = () => {
  const today = new Date();
  const dateStr = today.toLocaleDateString("fr-FR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-sm text-teal-600 font-medium mb-1 capitalize"
            >
              {dateStr}
            </motion.p>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
              Bonjour, Dr. Renard
            </h1>
            <p className="text-slate-400 mt-1 text-sm md:text-base">
              Voici le resume de votre etablissement aujourd&apos;hui.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="flex gap-2"
          >
            <button className="px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm">
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Exporter
              </span>
            </button>
            <button className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 text-sm font-semibold text-white hover:shadow-lg hover:shadow-teal-200 transition-all">
              <span className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                Nouveau soin
              </span>
            </button>
          </motion.div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
        <StatsCard
          title="Residents"
          value={statsGlobales.totalResidents}
          subtitle={`Capacite : ${statsGlobales.capaciteMax} places`}
          icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4-4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" /></svg>}
          color="#14b8a6"
          gradient="bg-gradient-to-br from-teal-400 to-emerald-500"
          delay={0.1}
          trend={{ value: 3, up: true }}
        />
        <StatsCard
          title="Personnel actif"
          value={statsGlobales.personnelActif}
          suffix={`/${statsGlobales.personnelTotal}`}
          subtitle="Equipe du jour"
          icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4-4v2" /><circle cx="9" cy="7" r="4" /></svg>}
          color="#8b5cf6"
          gradient="bg-gradient-to-br from-violet-400 to-purple-500"
          delay={0.15}
          trend={{ value: 5, up: true }}
        />
        <StatsCard
          title="Taux d'occupation"
          value={statsGlobales.tauxOccupation}
          suffix="%"
          subtitle="Chambres occupees"
          icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9,22 9,12 15,12 15,22" /></svg>}
          color="#f59e0b"
          gradient="bg-gradient-to-br from-amber-400 to-orange-500"
          delay={0.2}
          trend={{ value: 2, up: true }}
        />
        <StatsCard
          title="Soins du jour"
          value={statsGlobales.soinsPrevus}
          subtitle={`${statsGlobales.soinsEffectues} deja effectues`}
          icon={<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>}
          color="#f43f5e"
          gradient="bg-gradient-to-br from-rose-400 to-pink-500"
          delay={0.25}
          trend={{ value: 8, up: false }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        <div className="lg:col-span-2">
          <ActivityChart />
        </div>
        <div>
          <QuickActions />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        <div className="lg:col-span-2">
          <CareTimeline />
        </div>
        <div>
          <AlertsWidget />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
        <PathologieChart />
        <OccupationChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
        <div className="lg:col-span-2">
          <ResidentsList />
        </div>
        <div>
          <StaffWidget />
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="relative overflow-hidden rounded-2xl p-6 md:p-8 bg-gradient-to-r from-teal-500 via-emerald-500 to-teal-600 text-white mb-4"
      >
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full translate-y-1/3 -translate-x-1/4" />
        </div>
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold mb-1">Satisfaction des familles</h3>
            <p className="text-teal-100 text-sm">
              Score moyen : <span className="text-white font-bold text-lg">{statsGlobales.satisfactionFamilles}/5</span> &mdash; Base sur 124 avis
            </p>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.svg
                key={star}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + star * 0.1 }}
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill={star <= Math.floor(statsGlobales.satisfactionFamilles) ? "#FCD34D" : star <= statsGlobales.satisfactionFamilles ? "#FCD34D" : "rgba(255,255,255,0.3)"}
                stroke="none"
              >
                <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
              </motion.svg>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
