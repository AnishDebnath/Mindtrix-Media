import React from 'react';
import { motion } from 'framer-motion';

interface SectionHeaderProps {
    badgeIcon: string;
    badgeLabel: string;
    title: React.ReactNode;
    subtitle: string;
    as?: 'h1' | 'h2';
    className?: string;
    titleClassName?: string;
    subtitleClassName?: string;
}

/** Shared centered header with badge pill, animated heading, and subtitle. */
const SectionHeader: React.FC<SectionHeaderProps> = ({
    badgeIcon,
    badgeLabel,
    title,
    subtitle,
    as = 'h1',
    className = 'text-center mb-10 md:mb-12',
    titleClassName = 'text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white max-w-3xl mx-auto mb-3',
    subtitleClassName = 'text-xs sm:text-sm text-slate-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed font-normal px-4',
}) => {
    const HeadingTag = as === 'h2' ? motion.h2 : motion.h1;

    return (
        <div className={className}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/[0.12] bg-white dark:bg-neutral-900/60 backdrop-blur-md shadow-sm mb-4"
            >
                <span className="text-primary font-semibold uppercase text-xs tracking-wider flex items-center gap-1.5">
                    <span className="material-symbols-rounded text-sm">{badgeIcon}</span> {badgeLabel}
                </span>
            </motion.div>

            <HeadingTag
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={titleClassName}
            >
                {title}
            </HeadingTag>

            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className={subtitleClassName}
            >
                {subtitle}
            </motion.p>
        </div>
    );
};

export default SectionHeader;
