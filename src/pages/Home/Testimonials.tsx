import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TitleIconCapsule from '../../components/ui/TitleIconCapsule';
import ActionButton from '@/components/ui/ActionButton';
import { imageTestimonials } from '@/data/testimonial';
import mindtrixLogo from '@/assets/mindtrix-media-logo.png';

const quoteIcons = [
    { icon: 'format_quote', color: 'text-primary' },
    { icon: 'forum', color: 'text-secondary' },
    { icon: 'chat', color: 'text-primary' },
    { icon: 'record_voice_over', color: 'text-secondary' },
];

const worldIcons = [
    { icon: 'public', color: 'text-secondary' },
    { icon: 'favorite', color: 'text-primary' },
    { icon: 'thumb_up', color: 'text-secondary' },
    { icon: 'star', color: 'text-primary' },
];

const slideVariants = {
    enter: (direction: number) => ({
        x: direction > 0 ? '100%' : '-100%',
        opacity: 0.4,
        scale: 1.04,
    }),
    center: {
        x: 0,
        opacity: 1,
        scale: 1,
    },
    exit: (direction: number) => ({
        x: direction > 0 ? '-35%' : '35%',
        opacity: 0,
        scale: 0.96,
    }),
};

const Testimonials: React.FC = () => {
    const [[currentIndex, direction], setSlide] = useState<[number, number]>([0, 1]);
    const featuredTestimonial = imageTestimonials[currentIndex];

    const handleNext = () => {
        setSlide(([prev]) => [(prev + 1) % imageTestimonials.length, 1]);
    };

    const handlePrev = () => {
        setSlide(([prev]) => [(prev - 1 + imageTestimonials.length) % imageTestimonials.length, -1]);
    };

    return (
        <section className="py-8 md:py-12 2xl:py-16 bg-transparent relative">
            <div className="max-w-7xl mx-auto px-4 md:px-8 2xl:px-20 relative z-10">
                {/* Header Section */}
                <div className="text-center max-w-2xl mx-auto mb-8 md:mb-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/[0.12] bg-white dark:bg-neutral-900/60 backdrop-blur-md mb-4 shadow-sm"
                    >
                        <span className="text-primary font-semibold uppercase text-xs tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-rounded text-sm">reviews</span> Testimonials
                        </span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight leading-tight"
                    >
                        Kind Words{' '}
                        <TitleIconCapsule icons={quoteIcons} delay={0} />{' '}
                        <span className="text-primary">from Clients</span>{' '}
                        <TitleIconCapsule icons={worldIcons} delay={700} initialIndex={1} />{' '}
                        <span className="text-secondary">Worldwide</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed font-normal"
                    >
                        We've partnered with founders, startups, and established brands to build digital solutions that drive results.
                    </motion.p>
                </div>

                {/* Two Column Layout */}
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-stretch">

                    {/* Left Column - Featured Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative w-full lg:flex-1 min-w-0 aspect-[16/9] rounded-2xl md:rounded-3xl bg-neutral-950 border border-slate-200/90 dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden"
                    >
                        <AnimatePresence initial={false} custom={direction} mode="popLayout">
                            <motion.div
                                key={currentIndex}
                                custom={direction}
                                variants={slideVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                transition={{
                                    x: { type: 'spring', stiffness: 260, damping: 28 },
                                    opacity: { duration: 0.35 },
                                    scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                                }}
                                className="absolute inset-0"
                            >
                                <img
                                    src={featuredTestimonial.image}
                                    alt={featuredTestimonial.name}
                                    className="absolute inset-0 w-full h-full object-cover blur-[1.5px] scale-[1.01]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

                                <div className="absolute inset-x-6 bottom-6 md:inset-x-8 md:bottom-8 flex flex-col gap-6 md:gap-8">
                                    <motion.blockquote
                                        initial={{ opacity: 0, y: 14 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.4, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                                        className="text-sm md:text-base font-normal text-white leading-relaxed"
                                    >
                                        “{featuredTestimonial.text}”
                                    </motion.blockquote>
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.35, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                                        className="pr-24 flex flex-col gap-0.5 border-l-2 border-primary pl-3"
                                    >
                                        <p className="font-bold text-base md:text-lg text-white tracking-tight truncate">
                                            {featuredTestimonial.name}
                                        </p>
                                        <p className="text-secondary font-medium text-xs sm:text-sm truncate">
                                            {featuredTestimonial.title}
                                        </p>
                                    </motion.div>
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <span className="absolute top-6 left-6 md:top-8 md:left-8 z-20 text-xs font-mono font-bold text-primary bg-white/95 dark:bg-neutral-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-muted-slate/40 shadow-sm pointer-events-none overflow-hidden">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={currentIndex}
                                    initial={{ opacity: 0, y: 6 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -6 }}
                                    transition={{ duration: 0.2 }}
                                    className="inline-block"
                                >
                                    {(currentIndex + 1).toString().padStart(2, '0')}
                                </motion.span>
                            </AnimatePresence>
                        </span>

                        <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 z-20 flex gap-2">
                            <button
                                type="button"
                                onClick={handlePrev}
                                aria-label="Previous testimonial"
                                className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-black/40 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
                            >
                                <span className="material-symbols-rounded text-base">arrow_back</span>
                            </button>
                            <button
                                type="button"
                                onClick={handleNext}
                                aria-label="Next testimonial"
                                className="w-8 h-8 md:w-9 md:h-9 rounded-xl bg-black/40 backdrop-blur-md border border-white/25 flex items-center justify-center text-white hover:bg-primary hover:border-primary transition-all duration-200 hover:scale-105 active:scale-95 shadow-sm"
                            >
                                <span className="material-symbols-rounded text-base">arrow_forward</span>
                            </button>
                        </div>
                    </motion.div>

                    {/* Right Column - Sticky CTA Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="w-full lg:w-[280px] 2xl:w-[340px] flex-shrink-0 bg-white dark:bg-neutral-950 rounded-2xl md:rounded-3xl p-6 md:p-7 text-center relative overflow-hidden border border-slate-200/90 dark:border-white/[0.1] shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex flex-col items-center justify-center gap-5"
                    >
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-slate-200 bg-white p-1.5 shadow-inner flex items-center justify-center relative z-10">
                            <img
                                src={mindtrixLogo}
                                alt="Mindtrix Media"
                                className="w-full h-full object-contain"
                            />
                        </div>
                        <h3 className="text-lg md:text-xl font-display font-bold leading-tight text-slate-900 dark:text-white relative z-10 -mt-2">
                            Book a 15-min call
                        </h3>

                        <div className="w-full relative z-10">
                            <ActionButton to="/contact" fullWidth>
                                Book a Call
                            </ActionButton>
                        </div>

                        <div className="flex flex-col items-center gap-0.5 relative z-10">
                            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Prefer to Email?</p>
                            <a
                                href="mailto:mindtrixmediaindia@gmail.com"
                                className="text-slate-800 hover:text-primary transition-colors text-sm font-semibold border-b border-slate-200"
                            >
                                mindtrixmediaindia@gmail.com
                            </a>
                        </div>

                        <div className="flex flex-wrap justify-center gap-1.5 relative z-10 w-full">
                            {['Web Development', 'E-commerce', 'CRM Systems', 'Business Automation'].map((tag, i) => (
                                <span
                                    key={i}
                                    className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-default whitespace-nowrap"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>

                        {/* Background Effects */}
                        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
                    </motion.div>
                </div>
            </div>
        </section >
    );
};

export default Testimonials;
