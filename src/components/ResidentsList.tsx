import React from "react";
import { motion } from "framer-motion";
import { residents } from "../data/mockData";

const statutConfig = {
  stable: { label: "Stable", bg: "bg-emerald-50", text: "text-emerald-600", dot: "bg-emerald-400" },
  surveillance: { label: "Surveillance", bg: "bg-amber-50", text: "text-amber-600", dot: "bg-amber-400" },
  critique: { label: "Critique", bg: "bg-red-50", text: "text-red-600", dot: "bg-red-400" },
};

const ResidentsList: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.7 }}
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Residents recents</h3>
          <p className="text-sm text-slate-400">Derniers profils mis a jour</p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm font-semibold text-teal-600 hover:text-teal-700 px-4 py-2 rounded-xl hover:bg-teal-50 transition-colors"
        >
          Voir tout
        </motion.button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="text-left py-3 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Resident</th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Chambre</th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Pathologie</th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Statut</th>
              <th className="text-left py-3 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider">Age</th>
            </tr>
          </thead>
          <tbody>
            {residents.slice(0, 6).map((resident, index) => {
              const config = statutConfig[resident.statut];
              return (
                <motion.tr
                  key={resident.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + index * 0.05 }}
                  whileHover={{ backgroundColor: "#f8fafc" }}
                  className="border-b border-slate-50 cursor-pointer transition-colors"
                >
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-3">
                      <img
                        src={resident.photo}
                        alt={`${resident.prenom} ${resident.nom}`}
                        className="w-9 h-9 rounded-xl object-cover"
                      />
                      <div>
                        <p className="text-sm font-semibold text-slate-700">{resident.prenom} {resident.nom}</p>
                        <p className="text-xs text-slate-400">Depuis {resident.dateEntree}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-2">
                    <span className="text-sm font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">{resident.chambre}</span>
                  </td>
                  <td className="py-3 px-2 text-sm text-slate-600">{resident.pathologie}</td>
                  <td className="py-3 px-2">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-lg ${config.bg} ${config.text}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                      {config.label}
                    </span>
                  </td>
                  <td className="py-3 px-2 text-sm font-medium text-slate-600">{resident.age} ans</td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ResidentsList;
