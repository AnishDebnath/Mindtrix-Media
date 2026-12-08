import React from 'react';
import { motion } from 'framer-motion';

export interface FilterOption {
    id: string;
    label: string;
    icon: string;
}

interface FilterBarProps {
    options: FilterOption[];
    activeId: string;
    onChange: (id: string) => void;
    layoutId: string;
    className?: string;
    scrollable?: boolean;
}

/** Shared segmented pill filter bar with animated primary active indicator. */
const FilterBar: React.FC<FilterBarProps> = ({
    options,
    activeId,
    onChange,
    layoutId,
    className = 'mb-6 md:mb-8',
    scrollable = false,
}) => {
    const containerClass = scrollable
        ? 'inline-flex items-center gap-1 sm:gap-1.5 p-1 rounded-2xl bg-white dark:bg-neutral-900/60 border border-slate-300 dark:border-white/[0.12] shadow-sm backdrop-blur-md max-w-full overflow-x-auto no-scrollbar scrollbar-none touch-pan-x select-none'
        : 'inline-grid grid-cols-2 items-center gap-1 sm:gap-1.5 p-1 rounded-2xl bg-white dark:bg-neutral-900/60 border border-slate-300 dark:border-white/[0.12] shadow-sm backdrop-blur-md';

    const buttonSizing = scrollable
        ? 'px-3 sm:px-3.5 py-1.5 shrink-0'
        : 'min-w-[125px] sm:min-w-[140px] px-3 sm:px-4 py-1.5';

    return (
        <div className={`flex justify-center px-4 ${className}`}>
            <div className={containerClass}>
                {options.map((option) => {
                    const isActive = activeId === option.id;
                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={(e) => {
                                onChange(option.id);
                                if (scrollable) {
                                    e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                                }
                            }}
                            className={`group relative flex items-center justify-center gap-1.5 ${buttonSizing} rounded-xl text-[14px] font-semibold tracking-tight transition-all duration-200 whitespace-nowrap select-none cursor-pointer ${
                                isActive
                                    ? 'text-white'
                                    : 'text-slate-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-900'
                            }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId={layoutId}
                                    className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                                />
                            )}
                            <span
                                className={`material-symbols-rounded text-sm relative z-10 transition-colors ${
                                    isActive
                                        ? 'text-white'
                                        : 'text-slate-400 dark:text-neutral-500 group-hover:text-primary dark:group-hover:text-primary'
                                }`}
                            >
                                {option.icon}
                            </span>
                            <span className="relative z-10">{option.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default FilterBar;
