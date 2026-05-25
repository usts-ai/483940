import React from "react";
import { motion } from "framer-motion";
import { employes } from "../data/mockData";

const StaffWidget: React.FC = () => {
  const enService = employes.filter((e) => e.enService);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Equipe en service</h3>
          <p className="text-sm text-slate-400">{enService.length} actifs sur {employes.length}</p>
        </div>
        <div className="flex -space-x-2">
          {enService.slice(0, 4).map((emp) => (
            <img
              key={emp.id}
              src={emp.photo}
              alt={`${emp.prenom} ${emp.nom}`}
              className="w-8 h-8 rounded-full border-2 border-white object-cover"
            />
          ))}
          {enService.length > 4 && (
            <div className="w-8 h-8 rounded-full bg-teal-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-teal-600">
              +{enService.length - 4}
            </div>
          )}
        </div>
      </div>

      <div className="space-y-3">
        {employes.map((emp, index) => (
          <motion.div
            key={emp.id}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9 + index * 0.05 }}
            className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="relative">
              <img
                src={emp.photo}
                alt={`${emp.prenom} ${emp.nom}`}
                className="w-10 h-10 rounded-xl object-cover"
              />
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                  emp.enService ? "bg-emerald-400" : "bg-slate-300"
                }`}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-700 truncate">{emp.prenom} {emp.nom}</p>
              <p className="text-xs text-slate-400">{emp.role}</p>
            </div>
            <span
              className={`text-[10px] font-semibold px-2 py-1 rounded-lg ${
                emp.enService
                  ? "bg-emerald-50 text-emerald-600"
                  : "bg-slate-100 text-slate-400"
              }`}
            >
              {emp.enService ? "En service" : "Hors service"}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StaffWidget;
