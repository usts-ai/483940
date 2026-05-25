import React from "react";
import { motion } from "framer-motion";

const alerts = [
  {
    id: 1,
    type: "urgent" as const,
    title: "Tension arterielle elevee",
    description: "Jean Martin - Chambre 102B - TA 16/10",
    time: "Il y a 12 min",
  },
  {
    id: 2,
    type: "warning" as const,
    title: "Medicament en rupture de stock",
    description: "Metformine 500mg - Stock restant : 2 jours",
    time: "Il y a 45 min",
  },
  {
    id: 3,
    type: "info" as const,
    title: "Nouveau resident",
    description: "Admission prevue le 28 mai - Chambre 109A",
    time: "Il y a 2h",
  },
  {
    id: 4,
    type: "warning" as const,
    title: "Visite medecin traitant",
    description: "Dr. Moreau pour Mme Roux - Demain 10h",
    time: "Il y a 3h",
  },
];

const typeConfig = {
  urgent: {
    bg: "bg-red-50",
    border: "border-red-200",
    icon: "bg-red-100",
    iconColor: "text-red-500",
    dot: "bg-red-400",
  },
  warning: {
    bg: "bg-amber-50",
    border: "border-amber-200",
    icon: "bg-amber-100",
    iconColor: "text-amber-500",
    dot: "bg-amber-400",
  },
  info: {
    bg: "bg-blue-50",
    border: "border-blue-200",
    icon: "bg-blue-100",
    iconColor: "text-blue-500",
    dot: "bg-blue-400",
  },
};

const AlertsWidget: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.9 }}
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold text-slate-800">Alertes</h3>
          <motion.span
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-5 h-5 flex items-center justify-center rounded-full bg-red-100 text-red-600 text-[10px] font-bold"
          >
            {alerts.length}
          </motion.span>
        </div>
        <button className="text-sm font-semibold text-teal-600 hover:text-teal-700">
          Tout marquer lu
        </button>
      </div>

      <div className="space-y-3">
        {alerts.map((alert, index) => {
          const config = typeConfig[alert.type];
          return (
            <motion.div
              key={alert.id}
              initial={{ opacity: 0, x: -15 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + index * 0.08 }}
              whileHover={{ x: 4 }}
              className={`p-4 rounded-xl border ${config.bg} ${config.border} cursor-pointer transition-all hover:shadow-md`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg ${config.icon} flex items-center justify-center flex-shrink-0`}>
                  {alert.type === "urgent" ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={config.iconColor}>
                      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
                      <line x1="12" y1="9" x2="12" y2="13" />
                      <line x1="12" y1="17" x2="12.01" y2="17" />
                    </svg>
                  ) : alert.type === "warning" ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={config.iconColor}>
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={config.iconColor}>
                      <circle cx="12" cy="12" r="10" />
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-700">{alert.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{alert.description}</p>
                  <p className="text-[10px] text-slate-400 mt-1">{alert.time}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default AlertsWidget;
