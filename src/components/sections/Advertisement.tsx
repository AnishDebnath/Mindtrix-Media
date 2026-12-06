import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import TitleIconCapsule from '../ui/TitleIconCapsule';
import { advertisementSlides as slides } from '../../data/advertisement';

const primaryBtnClass =
    'inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-primary text-white px-4 py-2 rounded-xl font-medium text-xs sm:text-sm shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200 group/btn whitespace-nowrap w-fit';

const secondaryBtnClass =
    'inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900/60 dark:hover:bg-neutral-800 text-slate-700 dark:text-neutral-300 px-4 py-2 rounded-xl border border-slate-200/80 dark:border-white/[0.1] font-medium text-xs sm:text-sm backdrop-blur-md hover:scale-[1.02] active:scale-95 transition-all group/btn whitespace-nowrap w-fit';

const navBtnClass =
    'w-8 h-8 md:w-9 md:h-9 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100 dark:bg-neutral-900/80 backdrop-blur-md flex items-center justify-center text-slate-800 dark:text-white hover:bg-primary hover:border-primary hover:text-white transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm cursor-pointer';

const seeIcons = [
    { icon: 'visibility', color: 'text-primary' },
    { icon: 'preview', color: 'text-secondary' },
    { icon: 'auto_awesome', color: 'text-primary' },
    { icon: 'search', color: 'text-secondary' },
];

const buildIcons = [
    { icon: 'code_blocks', color: 'text-secondary' },
    { icon: 'architecture', color: 'text-primary' },
    { icon: 'terminal', color: 'text-secondary' },
    { icon: 'rocket_launch', color: 'text-primary' },
];

const leftContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.06 },
    },
    exit: {
        opacity: 0,
        transition: { duration: 0.15 },
    },
};

const leftItemVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] as const },
    },
};

const Advertisement: React.FC = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % slides.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [isPaused]);

    const current = slides[activeIndex];

    return (
        <section
            className="py-10 md:py-14 2xl:py-16 relative overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className="max-w-7xl mx-auto px-4 md:px-8 2xl:px-20 relative z-10">
                {/* Main Showcase Card */}
                <div className="bg-white dark:bg-neutral-950 rounded-2xl md:rounded-3xl border border-slate-200/90 dark:border-white/[0.1] p-5 sm:p-6 md:p-8 overflow-hidden relative shadow-[0_2px_16px_rgba(0,0,0,0.04)]">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center relative z-10">
                        {/* Left Content */}
                        <div className="flex flex-col justify-end h-full">
                            <div>
                                <AnimatePresence mode="wait">
                                <motion.div
                                    key={current.id}
                                    variants={leftContainerVariants}
                                    initial="hidden"
                                    animate="visible"
                                    exit="exit"
                                >
                                    <motion.div variants={leftItemVariants} className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/[0.12] bg-white dark:bg-neutral-900/60 shadow-sm mb-4">
                                        <span className="text-primary font-semibold uppercase text-xs tracking-wider flex items-center gap-1.5">
                                            <span className="material-symbols-rounded text-sm">{current.tabIcon}</span>
                                            {current.badgeLabel}
                                        </span>
                                    </motion.div>

                                    <motion.h2 variants={leftItemVariants} className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 leading-tight tracking-tight">
                                        {current.useCapsules ? (
                                            <>
                                                See It First{' '}
                                                <TitleIconCapsule icons={seeIcons} delay={0} />
                                                . <br />
                                                Then We <span className="text-primary">Build It</span>{' '}
                                                <TitleIconCapsule icons={buildIcons} delay={700} initialIndex={1} />.
                                            </>
                                        ) : (
                                            <>
                                                {current.headingStart}{' '}
                                                <TitleIconCapsule icons={seeIcons} delay={0} />
                                                <br />
                                                <span className="text-primary">{current.headingHighlight}</span>{' '}
                                                <TitleIconCapsule icons={buildIcons} delay={700} initialIndex={1} />.
                                            </>
                                        )}
                                    </motion.h2>

                                    <motion.p variants={leftItemVariants} className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 mb-6 sm:mb-8 leading-relaxed font-normal">
                                        {current.description}
                                    </motion.p>

                                    {/* Actions */}
                                    <motion.div variants={leftItemVariants} className="flex flex-col sm:flex-row sm:flex-nowrap gap-3.5">
                                        {current.primaryExternal ? (
                                            <a
                                                href={current.primaryTo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={primaryBtnClass}
                                            >
                                                <span>{current.primaryLabel}</span>
                                                <span className="material-symbols-rounded text-sm group-hover/btn:translate-x-0.5 transition-transform">{current.primaryIcon}</span>
                                            </a>
                                        ) : (
                                            <Link
                                                to={current.primaryTo}
                                                className={primaryBtnClass}
                                            >
                                                <span>{current.primaryLabel}</span>
                                                <span className="material-symbols-rounded text-sm group-hover/btn:translate-x-0.5 transition-transform">{current.primaryIcon}</span>
                                            </Link>
                                        )}

                                        {current.secondaryExternal ? (
                                            <a
                                                href={current.secondaryTo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={secondaryBtnClass}
                                            >
                                                <span className="material-symbols-rounded text-sm">{current.secondaryIcon}</span>
                                                <span>{current.secondaryLabel}</span>
                                            </a>
                                        ) : (
                                            <Link
                                                to={current.secondaryTo}
                                                className={secondaryBtnClass}
                                            >
                                                <span className="material-symbols-rounded text-sm">{current.secondaryIcon}</span>
                                                <span>{current.secondaryLabel}</span>
                                            </Link>
                                        )}
                                    </motion.div>
                                </motion.div>
                            </AnimatePresence>
                            </div>

                            {/* Slide Controls */}
                                <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-white/[0.08] flex items-center justify-between gap-4">
                                    <div className="flex items-center gap-1.5">
                                        {slides.map((slide, idx) => (
                                            <button
                                                key={slide.id}
                                                type="button"
                                                onClick={() => setActiveIndex(idx)}
                                                aria-label={`Show ${slide.tabLabel}`}
                                                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                                                    idx === activeIndex
                                                        ? 'w-7 bg-primary'
                                                        : 'w-2 bg-slate-300 dark:bg-neutral-700 hover:bg-primary/50'
                                                }`}
                                            />
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)}
                                            aria-label="Previous slide"
                                            className={navBtnClass}
                                        >
                                            <span className="material-symbols-rounded text-base">arrow_back</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
                                            aria-label="Next slide"
                                            className={navBtnClass}
                                        >
                                            <span className="material-symbols-rounded text-base">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Right Visual Preview: Stacked Cards */}
                            <div className="relative p-3 sm:p-5">
                                <div className="relative aspect-[4/3] w-full">
                                    {[2, 1, 0].map((offset) => {
                                        const slideIdx = (activeIndex + offset) % slides.length;
                                        const slide = slides[slideIdx];
                                        const isFront = offset === 0;

                                        return (
                                            <motion.div
                                                key={slide.id}
                                                onClick={() => !isFront && setActiveIndex(slideIdx)}
                                                initial={false}
                                                animate={{
                                                    scale: isFront ? 1 : 0.98,
                                                    x: offset === 0 ? 0 : offset === 1 ? -14 : 20,
                                                    y: offset === 0 ? 0 : offset === 1 ? 14 : -14,
                                                    rotate: offset === 0 ? 0 : offset === 1 ? -4 : 5,
                                                    opacity: offset === 0 ? 1 : offset === 1 ? 0.9 : 0.75,
                                                    zIndex: 30 - offset * 10,
                                                }}
                                                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                                                className={`absolute inset-0 rounded-2xl md:rounded-3xl border border-slate-300 dark:border-white/20 bg-white dark:bg-neutral-950 overflow-hidden shadow-2xl ${
                                                    isFront ? 'cursor-default group/card' : 'cursor-pointer'
                                                }`}
                                            >
                                                <img
                                                    src={slide.image}
                                                    alt={slide.tagLabel}
                                                    className={`w-full h-full object-cover object-top brightness-95 dark:brightness-85 transition-transform duration-700 ease-out ${
                                                        isFront ? 'group-hover/card:scale-105' : ''
                                                    }`}
                                                />
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Advertisement;
