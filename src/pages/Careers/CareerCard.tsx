import React from 'react';
import { motion } from 'framer-motion';
import { Opening } from '../../data/career';
import { primaryBtnClass, secondaryBtnClass } from '@/components/ui';

interface CareerCardProps {
    opening: Opening;
    index: number;
}

const CareerCard: React.FC<CareerCardProps> = ({ opening, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut", delay: index * 0.1 }}
            className="bg-white dark:bg-neutral-950/70 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 md:p-5 border border-slate-200/90 dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden relative"
        >
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 lg:gap-10">
                {/* Left - Role Info */}
                <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <span className="px-3 py-1 bg-indigo-50 dark:bg-primary/10 border border-indigo-100/80 dark:border-primary/20 rounded-lg text-[10px] md:text-xs font-semibold uppercase tracking-wider text-primary">
                            {opening.type}
                        </span>
                        <span className="px-3 py-1 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-lg text-[10px] md:text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-neutral-300">
                            {opening.location}
                        </span>
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
                        {opening.title}
                    </h3>
                    <p className="text-slate-600 dark:text-neutral-400 text-xs sm:text-sm leading-relaxed mb-4 font-normal">
                        {opening.description}
                    </p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {opening.perks.map((perk, i) => (
                            <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-400 text-xs sm:text-sm">
                                <span className="material-symbols-rounded text-sm text-primary mt-0.5 flex-shrink-0">check_circle</span>
                                {perk}
                            </li>
                        ))}
                    </ul>
                </div>
                {/* Right - Apply Panel */}
                <div className="flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-white/5 pt-6 lg:pt-0 lg:pl-8">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-3">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            <span className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wider">Hiring — Apply Now</span>
                        </div>
                        <div className="flex flex-col gap-3">
                            <a
                                href={`mailto:${opening.applyEmail}?subject=${encodeURIComponent('Application: ' + opening.title)}`}
                                className={primaryBtnClass}
                            >
                                <span className="material-symbols-rounded text-sm group-hover/btn:translate-x-0.5 transition-transform">send</span>
                                <span>Apply via Email</span>
                            </a>
                            {opening.whatsapp && (
                                <a
                                    href={`https://wa.me/${opening.whatsapp}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={secondaryBtnClass}
                                >
                                    <span className="material-symbols-rounded text-sm">chat</span>
                                    <span>WhatsApp</span>
                                </a>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-[10px] uppercase tracking-widest">
                        <span className="material-symbols-rounded text-sm text-primary">verified</span>
                        Direct hiring · No fees · No middlemen
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default CareerCard;