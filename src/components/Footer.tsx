import React from "react";
import { motion } from "framer-motion";

const Footer: React.FC = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      className="mt-8 border-t border-slate-200/60 bg-white/60 backdrop-blur-sm"
    >
      <div className="px-4 md:px-8 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-teal-400 to-emerald-500 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <span className="font-bold text-slate-700">ResidCare</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Solution de gestion pour EHPAD et maisons de retraite. Simplifiez le suivi des residents et optimisez la coordination des soins.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-3">Navigation</h4>
            <ul className="space-y-2">
              {["Tableau de bord", "Residents", "Planning soins", "Rapports"].map((item) => (
                <li key={item}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 3 }}
                    className="text-xs text-slate-400 hover:text-teal-500 transition-colors inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-3">Support</h4>
            <ul className="space-y-2">
              {["Centre d'aide", "Documentation", "Contact support", "Formations"].map((item, i) => (
                <li key={i}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 3 }}
                    className="text-xs text-slate-400 hover:text-teal-500 transition-colors inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-slate-700 mb-3">Informations legales</h4>
            <ul className="space-y-2">
              {["Mentions legales", "Politique de confidentialite", "CGU", "RGPD"].map((item, i) => (
                <li key={i}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 3 }}
                    className="text-xs text-slate-400 hover:text-teal-500 transition-colors inline-block"
                  >
                    {item}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-4 border-t border-slate-100 gap-3">
          <p className="text-[11px] text-slate-400">
            &copy; 2026 ResidCare. Tous droits reserves.
          </p>
          <div className="flex items-center gap-4">
            {[
              <svg key="fb" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" /></svg>,
              <svg key="tw" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5 0-.28-.03-.56-.08-.83A7.72 7.72 0 0023 3z" /></svg>,
              <svg key="li" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" /></svg>,
            ].map((icon, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-teal-500 flex items-center justify-center text-slate-400 transition-colors"
              >
                {icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
