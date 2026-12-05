import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import TitleIconCapsule from '../../components/ui/TitleIconCapsule';

const caseStudyIcons = [
    { icon: 'deployed_code', color: 'text-primary' },
    { icon: 'auto_awesome', color: 'text-secondary' },
    { icon: 'rocket_launch', color: 'text-primary' },
    { icon: 'verified', color: 'text-secondary' },
];

interface ProjectDetailHeaderProps {
    productId?: string;
    title: string;
    subtitle: string;
    liveLink?: string;
    liveLabel?: string;
    buyLink?: string;
    customiseLink?: string;
    isPrebuilt?: boolean;
    isProduct?: boolean;
    logo?: string;
}

const ProjectDetailHeader: React.FC<ProjectDetailHeaderProps> = ({ productId, title, subtitle, liveLink, liveLabel, buyLink, customiseLink, isPrebuilt, isProduct, logo }) => {
    return (
        <div className="mb-12 text-center">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/[0.12] bg-white dark:bg-neutral-900/60 backdrop-blur-md mb-4 shadow-sm"
            >
                <span className="text-primary font-semibold uppercase text-xs tracking-wider flex items-center gap-1.5">
                    <span className="material-symbols-rounded text-sm">description</span> Case Study
                </span>
            </motion.div>

            <div className="flex flex-col items-center justify-center text-center">
                {logo && (
                    <motion.img
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        src={logo}
                        alt={title}
                        className="h-8 md:h-10 w-auto object-contain mb-4"
                    />
                )}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-3xl"
                >
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight leading-tight">
                        {(() => {
                            const words = title.split(':')[0].trim().split(' ');
                            const last = words.pop();
                            const secondLast = words.length > 1 ? words.pop() : null;
                            return (
                                <>
                                    {words.join(' ')}{' '}
                                    {secondLast && <span className="text-primary">{secondLast} </span>}
                                    <TitleIconCapsule icons={caseStudyIcons} delay={0} />{' '}
                                    <span className={secondLast ? 'text-secondary' : 'text-primary'}>{last}</span>
                                </>
                            );
                        })()}
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed font-normal">
                        {subtitle}
                    </p>
                </motion.div>

                {isProduct ? (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 flex flex-wrap items-center justify-center gap-3"
                    >
                        <Link
                            to={buyLink || "/contact"}
                            className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black pl-4 pr-1.5 py-1.5 rounded-xl font-medium text-xs sm:text-sm shadow-sm hover:scale-[1.02] active:scale-95 transition-all group"
                        >
                            <span>
                                {productId === 'digital-album'
                                    ? 'Get Digital Album'
                                    : productId === 'digital-invitation'
                                        ? 'Get Digital Invitation'
                                        : 'Book a Demo'}
                            </span>
                            <div className="w-7 h-7 rounded-lg bg-white dark:bg-black text-slate-950 dark:text-white flex items-center justify-center">
                                <span className="material-symbols-rounded text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                    {productId === 'digital-album'
                                        ? 'photo_album'
                                        : productId === 'digital-invitation'
                                            ? 'celebration'
                                            : 'calendar_today'}
                                </span>
                            </div>
                        </Link>
                        {liveLink && (
                            <a
                                href={liveLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900/60 dark:hover:bg-neutral-800 text-slate-700 dark:text-neutral-300 pl-4 pr-1.5 py-1.5 rounded-xl border border-slate-200/80 dark:border-white/[0.1] font-medium text-xs sm:text-sm backdrop-blur-md hover:scale-[1.02] active:scale-95 transition-all group"
                            >
                                <span>
                                    {liveLabel || (productId === 'digital-album' || productId === 'digital-invitation' ? 'Live Preview' : 'Visit Site')}
                                </span>
                                <div className="w-7 h-7 rounded-lg bg-white dark:bg-black text-slate-950 dark:text-white flex items-center justify-center">
                                    <span className="material-symbols-rounded text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                                        {productId === 'digital-album' || productId === 'digital-invitation' ? 'visibility' : 'open_in_new'}
                                    </span>
                                </div>
                            </a>
                        )}
                    </motion.div>
                ) : isPrebuilt ? (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 flex flex-wrap items-center justify-center gap-3"
                    >
                        <Link
                            to={buyLink || "/contact"}
                            className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black pl-4 pr-1.5 py-1.5 rounded-xl font-medium text-xs sm:text-sm shadow-sm hover:scale-[1.02] active:scale-95 transition-all group"
                        >
                            <span>Buy Now</span>
                            <div className="w-7 h-7 rounded-lg bg-white dark:bg-black text-slate-950 dark:text-white flex items-center justify-center">
                                <span className="material-symbols-rounded text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">shopping_cart</span>
                            </div>
                        </Link>
                        <Link
                            to={customiseLink || "/contact"}
                            className="inline-flex items-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900/60 dark:hover:bg-neutral-800 text-slate-700 dark:text-neutral-300 pl-4 pr-1.5 py-1.5 rounded-xl border border-slate-200/80 dark:border-white/[0.1] font-medium text-xs sm:text-sm backdrop-blur-md hover:scale-[1.02] active:scale-95 transition-all group"
                        >
                            <span>Customise</span>
                            <div className="w-7 h-7 rounded-lg bg-white dark:bg-black text-slate-950 dark:text-white flex items-center justify-center">
                                <span className="material-symbols-rounded text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">tune</span>
                            </div>
                        </Link>
                    </motion.div>
                ) : liveLink && (
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8"
                    >
                        <a
                            href={liveLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-slate-950 hover:bg-slate-800 dark:bg-white dark:hover:bg-neutral-200 text-white dark:text-black pl-4 pr-1.5 py-1.5 rounded-xl font-medium text-xs sm:text-sm shadow-sm hover:scale-[1.02] active:scale-95 transition-all group"
                        >
                            <span>Live Preview</span>
                            <div className="w-7 h-7 rounded-lg bg-white dark:bg-black text-slate-950 dark:text-white flex items-center justify-center">
                                <span className="material-symbols-rounded text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">arrow_outward</span>
                            </div>
                        </a>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ProjectDetailHeader;
