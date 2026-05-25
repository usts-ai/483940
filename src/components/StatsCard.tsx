import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface StatsCardProps {
  title: string;
  value: number;
  suffix?: string;
  subtitle: string;
  icon: React.ReactNode;
  color: string;
  gradient: string;
  delay?: number;
  trend?: { value: number; up: boolean };
}

const AnimatedCounter: React.FC<{ target: number; duration?: number; suffix?: string }> = ({
  target,
  duration = 1500,
  suffix = "",
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const StatsCard: React.FC<StatsCardProps> = ({
  title,
  value,
  suffix,
  subtitle,
  icon,
  color,
  gradient,
  delay = 0,
  trend,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="relative overflow-hidden bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-slate-200 transition-all duration-300 group"
    >
      <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full opacity-10 ${gradient} group-hover:opacity-20 transition-opacity`} />

      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl ${gradient} flex items-center justify-center shadow-lg`} style={{ boxShadow: `0 8px 24px ${color}33` }}>
          {icon}
        </div>
        {trend && (
          <div className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-lg ${trend.up ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"}`}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ transform: trend.up ? "none" : "rotate(180deg)" }}>
              <polyline points="18,15 12,9 6,15" />
            </svg>
            {trend.value}%
          </div>
        )}
      </div>

      <div>
        <h3 className="text-2xl md:text-3xl font-bold text-slate-800">
          <AnimatedCounter target={value} suffix={suffix} />
        </h3>
        <p className="text-sm font-medium text-slate-500 mt-0.5">{title}</p>
        <p className="text-xs text-slate-400 mt-1">{subtitle}</p>
      </div>
    </motion.div>
  );
};

export default StatsCard;
