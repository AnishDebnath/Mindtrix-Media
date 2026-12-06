import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import TitleIconCapsule from '../../components/ui/TitleIconCapsule';
import { imageTestimonials } from '@/data/testimonial';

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
                    <div className="w-full lg:flex-1 min-w-0">

                        {/* Featured Testimonial Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="relative w-full aspect-[16/9] rounded-2xl md:rounded-3xl bg-neutral-950 border border-slate-200/90 dark:border-white/[0.08] shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden"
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
                                    {/* Background Image */}
                                    <img
                                        src={featuredTestimonial.image}
                                        alt={featuredTestimonial.name}
                                        className="absolute inset-0 w-full h-full object-cover blur-[3px] scale-[1.01]"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                                    {/* Slide Quote + Author */}
                                    <div className="absolute inset-0 p-6 md:p-8 2xl:p-10 flex flex-col justify-end">
                                        <div className="space-y-6 md:space-y-8">
                                            <motion.blockquote
                                                initial={{ opacity: 0, y: 12 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                                                className="text-sm md:text-base font-normal text-white leading-relaxed min-h-[3em] md:min-h-[2.5em]"
                                            >
                                                {featuredTestimonial.text}
                                            </motion.blockquote>

                                            <div className="pr-20">
                                                <motion.div
                                                    initial={{ opacity: 0, y: 8 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.35, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                                                    className="text-white"
                                                >
                                                    <p className="font-semibold text-sm md:text-base">{featuredTestimonial.name}</p>
                                                    <p className="text-white/75 text-xs">
                                                        {featuredTestimonial.title}
                                                    </p>
                                                </motion.div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>

                            {/* Fixed Controls & Counter Overlay */}
                            <div className="absolute inset-0 p-6 md:p-8 2xl:p-10 flex flex-col justify-between pointer-events-none z-20">
                                {/* Top: Counter */}
                                <div>
                                    <span className="text-white/75 font-bold mb-1.5 text-[10px] md:text-xs block">
                                        {(currentIndex + 1).toString().padStart(2, '0')} / {imageTestimonials.length.toString().padStart(2, '0')}
                                    </span>
                                    <div className="h-0.5 w-10 bg-white/30" />
                                </div>

                                {/* Bottom Right: Navigation Buttons */}
                                <div className="flex justify-end">
                                    <div className="flex gap-2 pointer-events-auto">
                                        <button
                                            type="button"
                                            onClick={handlePrev}
                                            aria-label="Previous testimonial"
                                            className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all active:scale-95"
                                        >
                                            <span className="material-symbols-rounded text-base">arrow_back</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleNext}
                                            aria-label="Next testimonial"
                                            className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/30 transition-all active:scale-95"
                                        >
                                            <span className="material-symbols-rounded text-base">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Column - Sticky CTA Card */}
                    <div className="w-full lg:w-[280px] 2xl:w-[340px] flex-shrink-0 flex flex-col">
                        <div className="h-full">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="bg-white dark:bg-neutral-950 rounded-2xl md:rounded-3xl p-6 md:p-7 text-center relative overflow-hidden border border-slate-200/90 dark:border-white/[0.1] shadow-[0_2px_12px_rgba(0,0,0,0.04)] h-full flex flex-col items-center justify-center gap-5"
                            >
                                <div className="flex flex-col items-center gap-3 relative z-10 w-full">
                                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-slate-200 bg-slate-50 shadow-inner">
                                        <img
                                            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
                                            alt="Avatar"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <h3 className="text-lg md:text-xl font-display font-bold leading-tight text-slate-900 dark:text-white">
                                        Book a 15-min call
                                    </h3>
                                </div>

                                <div className="w-full flex flex-col items-center gap-4 relative z-10">
                                    <Link
                                        to="/contact"
                                        className="inline-flex items-center justify-between gap-2 bg-slate-950 text-white hover:bg-slate-800 font-medium text-xs sm:text-sm pl-4 pr-1.5 py-1.5 rounded-xl transition-all group w-full shadow-sm active:scale-95"
                                    >
                                        <span>Book a Call</span>
                                        <div className="w-6 h-6 bg-white rounded-lg flex items-center justify-center text-black">
                                            <span className="material-symbols-rounded text-sm group-hover:rotate-45 transition-transform duration-300">arrow_outward</span>
                                        </div>
                                    </Link>

                                    <div className="flex flex-col items-center gap-0.5">
                                        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">Prefer to Email?</p>
                                        <a
                                            href="mailto:mindtrixmediaindia@gmail.com"
                                            className="text-slate-800 hover:text-primary transition-colors text-sm font-semibold border-b border-slate-200"
                                        >
                                            mindtrixmediaindia@gmail.com
                                        </a>
                                    </div>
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
                                <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>
                                <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary/5 blur-[100px] rounded-full pointer-events-none"></div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </section >
    );
};

export default Testimonials;
