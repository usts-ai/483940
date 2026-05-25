import React from "react";
import { motion } from "framer-motion";
import { soinsAujourdhui } from "../data/mockData";

const statutStyle = {
  effectue: { bg: "bg-emerald-400", ring: "ring-emerald-100", label: "Effectue", badge: "bg-emerald-50 text-emerald-600" },
  en_cours: { bg: "bg-amber-400", ring: "ring-amber-100", label: "En cours", badge: "bg-amber-50 text-amber-600" },
  planifie: { bg: "bg-slate-300", ring: "ring-slate-100", label: "Planifie", badge: "bg-slate-50 text-slate-500" },
};

const CareTimeline: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Planning des soins</h3>
          <p className="text-sm text-slate-400">Aujourd&apos;hui - 25 Mai 2026</p>
        </div>
        <div className="flex gap-2">
          {Object.entries(statutStyle).map(([key, val]) => (
            <span key={key} className="flex items-center gap-1.5 text-[10px] font-medium text-slate-500">
              <span className={`w-2 h-2 rounded-full ${val.bg}`} />
              {val.label}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-1 max-h-[480px] overflow-y-auto pr-1">
        {soinsAujourdhui.map((soin, index) => {
          const style = statutStyle[soin.statut];
          return (
            <motion.div
              key={soin.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.05 }}
              whileHover={{ scale: 1.01, x: 4 }}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors group"
            >
              <div className="flex flex-col items-center w-14 flex-shrink-0">
                <span className="text-sm font-bold text-slate-700">{soin.heure}</span>
              </div>

              <div className="relative flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${style.bg} ring-4 ${style.ring}`} />
                {index < soinsAujourdhui.length - 1 && (
                  <div className="w-0.5 h-8 bg-slate-100 absolute top-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-semibold text-slate-700 truncate">{soin.type}</p>
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${style.badge}`}>
                    {style.label}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">
                  {soin.residentNom} &middot; {soin.employe}
                </p>
              </div>

              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-slate-300 group-hover:text-teal-400 transition-colors flex-shrink-0"
              >
                <polyline points="9,18 15,12 9,6" />
              </svg>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CareTimeline;
