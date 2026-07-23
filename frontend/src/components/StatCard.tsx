'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: 'teal' | 'emerald' | 'amber' | 'rose';
  description?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  variant = 'teal',
  description,
}) => {
  const variantStyles = {
    teal: {
      border: 'border-l-[#006877]',
      bgIcon: 'bg-[#eff9fa] text-[#006877]',
      shadow: 'hover:shadow-glow',
    },
    emerald: {
      border: 'border-l-[#059669]',
      bgIcon: 'bg-emerald-50 text-[#059669]',
      shadow: 'hover:shadow-glow-emerald',
    },
    amber: {
      border: 'border-l-[#d97706]',
      bgIcon: 'bg-amber-50 text-[#d97706]',
      shadow: 'hover:shadow-glow-amber',
    },
    rose: {
      border: 'border-l-rose-500',
      bgIcon: 'bg-rose-50 text-rose-600',
      shadow: 'hover:shadow-lg',
    },
  };

  const style = variantStyles[variant];

  return (
    <div
      className={`bg-white rounded-2xl p-5 border border-slate-200/80 border-l-4 ${style.border} ${style.shadow} transition-all duration-300 flex items-center justify-between gap-4`}
    >
      <div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {title}
        </span>
        <div className="text-3xl font-extrabold text-slate-900 mt-1 tracking-tight">
          {value}
        </div>
        {description && (
          <p className="text-xs font-medium text-slate-500 mt-1">{description}</p>
        )}
      </div>
      <div className={`p-3.5 rounded-2xl ${style.bgIcon} flex-shrink-0`}>
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
};
