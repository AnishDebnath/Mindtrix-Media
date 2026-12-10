import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SectionHeader } from '@/components/ui';
import { LegalSection, LEGAL_LAST_UPDATED } from '@/data/legal';
import { SITE_CONTACT } from '@/constants/site';

const CTA = lazy(() => import('@/components/sections/CTA'));

interface LegalDocumentProps {
    badgeIcon: string;
    badgeLabel: string;
    title: React.ReactNode;
    subtitle: string;
    sections: LegalSection[];
    siblingLink: {
        label: string;
        to: string;
        icon: string;
    };
}

const LegalDocument: React.FC<LegalDocumentProps> = ({
    badgeIcon,
    badgeLabel,
    title,
    subtitle,
    sections,
    siblingLink,
}) => {
    const handleSelectSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const target = document.getElementById(id);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <div className="pt-28 md:pt-36 2xl:pt-40 pb-0 relative">
            <div className="max-w-7xl mx-auto px-4 md:px-8 2xl:px-20 relative z-10">
                <SectionHeader
                    badgeIcon={badgeIcon}
                    badgeLabel={badgeLabel}
                    title={title}
                    subtitle={subtitle}
                />

                <div className="flex justify-center mb-8 md:mb-12">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white dark:bg-neutral-900/60 border border-slate-300 dark:border-white/[0.12] shadow-sm backdrop-blur-md text-xs font-semibold text-slate-600 dark:text-neutral-300">
                        <span className="material-symbols-rounded text-primary text-sm">update</span>
                        <span>Last Updated: {LEGAL_LAST_UPDATED}</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 pb-12 md:pb-20 items-start">
                    <aside className="lg:col-span-4 lg:sticky lg:top-28">
                        <div className="bg-white dark:bg-neutral-950/70 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 md:p-5 border border-slate-200/90 dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.04)]">
                            <h2 className="text-[10px] md:text-xs font-semibold uppercase tracking-wider text-primary mb-3 px-1">
                                On This Page
                            </h2>
                            <nav className="space-y-1">
                                {sections.map((section, idx) => (
                                    <a
                                        key={section.id}
                                        href={`#${section.id}`}
                                        onClick={(e) => handleSelectSection(e, section.id)}
                                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-600 dark:text-neutral-300 hover:text-primary dark:hover:text-primary hover:bg-slate-50 dark:hover:bg-white/[0.04] transition-colors"
                                    >
                                        <span className="text-[10px] md:text-xs font-bold text-slate-400 dark:text-neutral-500 w-5 shrink-0">
                                            {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                                        </span>
                                        <span className="truncate">{section.title}</span>
                                    </a>
                                ))}
                            </nav>

                            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-white/5 space-y-2">
                                <Link
                                    to={siblingLink.to}
                                    className="flex items-center justify-between px-3 py-2 rounded-xl bg-slate-50 dark:bg-white/5 hover:bg-slate-100 dark:hover:bg-white/10 border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-800 dark:text-neutral-200 transition-colors"
                                >
                                    <span className="flex items-center gap-2">
                                        <span className="material-symbols-rounded text-primary text-base">
                                            {siblingLink.icon}
                                        </span>
                                        {siblingLink.label}
                                    </span>
                                    <span className="material-symbols-rounded text-sm text-slate-400">
                                        arrow_forward
                                    </span>
                                </Link>

                                <div className="pt-3 mt-1 border-t border-slate-100 dark:border-white/5 px-1 space-y-1.5">
                                    <p className="text-[10px] md:text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-neutral-500">
                                        For Further Discussion
                                    </p>
                                    <p className="text-xs text-slate-600 dark:text-neutral-400 leading-relaxed">
                                        Have questions or need clarification? Reach our team anytime.
                                    </p>
                                    <a
                                        href={SITE_CONTACT.mailto}
                                        className="group flex items-center gap-2.5 pt-1 text-xs font-semibold text-slate-900 dark:text-white hover:text-primary dark:hover:text-primary transition-colors"
                                    >
                                        <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                                            <span className="material-symbols-rounded text-sm">mail</span>
                                        </span>
                                        <span className="truncate">{SITE_CONTACT.email}</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <div className="lg:col-span-8 space-y-4 md:space-y-6">
                        {sections.map((section, idx) => {
                            const isAlternate = idx % 2 === 1;
                            return (
                                <motion.section
                                    key={section.id}
                                    id={section.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: '-5%' }}
                                    transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
                                    className="scroll-mt-28 bg-white dark:bg-neutral-950/70 backdrop-blur-md rounded-2xl md:rounded-3xl p-4 md:p-5 border border-slate-200/90 dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
                                >
                                    <div className="flex items-center gap-2 mb-2.5">
                                        <span className={`w-8 h-[2px] ${isAlternate ? 'bg-secondary' : 'bg-primary'}`} />
                                        <span className={`font-bold tracking-widest uppercase text-xs ${isAlternate ? 'text-secondary' : 'text-primary'}`}>
                                            {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}
                                        </span>
                                    </div>
                                    <h2 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
                                        {section.title}
                                    </h2>
                                    <div className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-neutral-400 leading-relaxed font-normal">
                                        {section.paragraphs.map((paragraph, pIdx) => (
                                            <p key={pIdx}>{paragraph}</p>
                                        ))}
                                    </div>
                                    {section.bullets && section.bullets.length > 0 && (
                                        <ul className="mt-3 space-y-2">
                                            {section.bullets.map((bullet, bIdx) => (
                                                <li
                                                    key={bIdx}
                                                    className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed"
                                                >
                                                    <span className={`material-symbols-rounded text-sm mt-0.5 flex-shrink-0 ${isAlternate ? 'text-secondary' : 'text-primary'}`}>
                                                        check_circle
                                                    </span>
                                                    <span>{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </motion.section>
                            );
                        })}
                    </div>
                </div>
            </div>

            <Suspense fallback={null}>
                <CTA />
            </Suspense>
        </div>
    );
};

export default LegalDocument;
