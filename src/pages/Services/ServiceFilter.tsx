import React from 'react';
import { motion } from 'framer-motion';

interface ServiceFilterProps {
    activeCategory: 'Development' | 'Creative';
    setActiveCategory: (category: 'Development' | 'Creative') => void;
}

const serviceCategories = [
    { id: 'Development' as const, label: 'Development', icon: 'code_blocks' },
    { id: 'Creative' as const, label: 'Creative', icon: 'palette' },
];

const ServiceFilter: React.FC<ServiceFilterProps> = ({ activeCategory, setActiveCategory }) => {
    return (
        <div className="flex justify-center mb-6 md:mb-8 px-4">
            <div className="inline-grid grid-cols-2 items-center gap-1 sm:gap-1.5 p-1 rounded-2xl bg-white dark:bg-neutral-900/60 border border-slate-300 dark:border-white/[0.12] shadow-sm backdrop-blur-md">
                {serviceCategories.map((cat) => {
                    const isActive = activeCategory === cat.id;
                    return (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`group relative flex items-center justify-center gap-1.5 min-w-[125px] sm:min-w-[140px] px-3 sm:px-4 py-1.5 rounded-xl text-[14px] font-semibold tracking-tight transition-all duration-200 whitespace-nowrap select-none cursor-pointer ${
                                isActive
                                    ? 'text-white'
                                    : 'text-slate-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-900'
                            }`}
                        >
                            {isActive && (
                                <motion.div
                                    layoutId="activeServiceFilterPill"
                                    className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                                />
                            )}
                            <span
                                className={`material-symbols-rounded text-sm relative z-10 transition-colors ${
                                    isActive ? 'text-white' : 'text-slate-400 dark:text-neutral-500 group-hover:text-primary dark:group-hover:text-primary'
                                }`}
                            >
                                {cat.icon}
                            </span>
                            <span className="relative z-10">{cat.label}</span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default ServiceFilter;
