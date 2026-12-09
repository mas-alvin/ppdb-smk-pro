import React from 'react';
import LucideNavIcon from './LucideNavIcon';

const TONE_STYLES = {
    blue: {
        borderLeft: 'border-l-blue-500',
        iconBox: 'bg-blue-50 text-blue-600',
        subtext: 'text-blue-600',
    },
    purple: {
        borderLeft: 'border-l-purple-500',
        iconBox: 'bg-purple-50 text-purple-600',
        subtext: 'text-purple-600',
    },
    emerald: {
        borderLeft: 'border-l-emerald-500',
        iconBox: 'bg-emerald-50 text-emerald-600',
        subtext: 'text-emerald-600',
    },
    amber: {
        borderLeft: 'border-l-amber-500',
        iconBox: 'bg-amber-50 text-amber-600',
        subtext: 'text-amber-600',
    },
    red: {
        borderLeft: 'border-l-red-500',
        iconBox: 'bg-red-50 text-red-600',
        subtext: 'text-red-600',
    },
};

export default function StatCard({
    label,
    value,
    unit = '',
    hint = '',
    icon: IconComponent = null,
    iconName = 'bar-chart',
    tone = 'blue',
    className = '',
}) {
    const style = TONE_STYLES[tone] || TONE_STYLES.blue;

    return (
        <div
            className={`bg-white rounded-sm border border-slate-200/90 p-3 shadow-xs hover:shadow-md transition-all ${className}`}
        >
            <div
                className={`border-l-4 ${style.borderLeft} pl-3.5 pr-1 py-0.5 flex items-center gap-3.5`}
            >
                <div
                    className={`size-10 rounded-sm flex items-center justify-center shrink-0 ${style.iconBox}`}
                >
                    {IconComponent ? (
                        <IconComponent className="w-5 h-5" />
                    ) : (
                        <LucideNavIcon name={iconName} className="w-5 h-5" />
                    )}
                </div>

                <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">
                        {label}
                    </p>
                    <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-xl sm:text-2xl font-extrabold text-slate-900 tabular-nums">
                            {typeof value === 'number' ? value.toLocaleString('id-ID') : value}
                        </span>
                        {unit && (
                            <span className="text-xs font-semibold text-slate-400">{unit}</span>
                        )}
                    </div>
                    {hint && (
                        <p className={`text-[11px] font-semibold mt-0.5 truncate ${style.subtext}`}>
                            {hint}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
