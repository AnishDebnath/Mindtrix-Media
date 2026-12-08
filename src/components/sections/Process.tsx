import React from 'react';
import { motion } from 'framer-motion';
import TitleIconCapsule from '../ui/TitleIconCapsule';
import MediaPreview from '../ui/MediaPreview';
import SectionHeader from '../ui/SectionHeader';

// ponytail: local process video assets
import dropRequirementVid from '@/assets/process/drop-requirement.mp4';
import magicVid from '@/assets/process/magic.mp4';
import feedbackVid from '@/assets/process/feedback.mp4';
import launchVid from '@/assets/process/launch.mp4';

const planIcons = [
    { icon: 'conversion_path', color: 'text-primary' },
    { icon: 'schema', color: 'text-secondary' },
    { icon: 'draw', color: 'text-primary' },
    { icon: 'assignment', color: 'text-secondary' },
];

const workIcons = [
    { icon: 'published_with_changes', color: 'text-secondary' },
    { icon: 'check_circle', color: 'text-primary' },
    { icon: 'rocket_launch', color: 'text-secondary' },
    { icon: 'speed', color: 'text-primary' },
];

const Process: React.FC = () => {
    return (
        <section className="py-8 md:py-12 2xl:py-16 bg-transparent" id="process">
            <div className="max-w-4xl mx-auto px-4 md:px-8">
                <SectionHeader
                    as="h2"
                    badgeIcon="route"
                    badgeLabel="Process"
                    title={
                        <>
                            How <span className="text-primary">We Plan</span>{' '}
                            <TitleIconCapsule icons={planIcons} delay={0} />{' '}
                            & <span className="text-secondary">Work</span>{' '}
                            <TitleIconCapsule icons={workIcons} delay={700} initialIndex={1} />
                        </>
                    }
                    subtitle="A simple, structured process that takes your idea from planning to a launched, working system."
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 max-w-4xl mx-auto">
                    {/* Step 01 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="bg-white dark:bg-neutral-950/70 rounded-2xl md:rounded-3xl p-2 md:p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-slate-200/90 hover:border-slate-300 dark:border-white/[0.08] dark:hover:border-neutral-700 backdrop-blur-md transition-all duration-300 group"
                    >
                        <div className="aspect-[16/10] relative mb-3 bg-slate-50 dark:bg-black rounded-xl md:rounded-2xl border border-slate-100 dark:border-white/[0.06] overflow-hidden shrink-0 mx-auto w-full">
                            <span className="absolute top-3 left-3 z-30 text-xs font-mono font-bold text-primary bg-white/95 dark:bg-neutral-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-muted-slate/40 shadow-sm">01</span>
                            <MediaPreview src={dropRequirementVid} alt="Drop Your Requirement" preload="metadata" />
                        </div>
                        <div className="px-2 pb-2 pt-0.5">
                            <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white mb-1.5 tracking-tight">Drop Your Requirement</h3>
                            <p className="text-slate-600 dark:text-neutral-400 text-xs md:text-sm leading-relaxed">Share your idea, business goals, and project requirements with us. We listen carefully to understand exactly what you want to build.</p>
                        </div>
                    </motion.div>

                    {/* Step 02 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="bg-white dark:bg-neutral-950/70 rounded-2xl md:rounded-3xl p-2 md:p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-slate-200/90 hover:border-slate-300 dark:border-white/[0.08] dark:hover:border-neutral-700 backdrop-blur-md transition-all duration-300 group"
                    >
                        <div className="aspect-[16/10] relative mb-3 bg-slate-50 dark:bg-black rounded-xl md:rounded-2xl border border-slate-100 dark:border-white/[0.06] overflow-hidden shrink-0 w-full">
                            <span className="absolute top-3 left-3 z-30 text-xs font-mono font-bold text-secondary bg-white/95 dark:bg-neutral-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-muted-slate/40 shadow-sm">02</span>
                            <MediaPreview src={magicVid} alt="We Do Our Magic" preload="metadata" />
                        </div>
                        <div className="px-2 pb-2 pt-0.5">
                            <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white mb-1.5 tracking-tight">We Do Our Magic</h3>
                            <p className="text-slate-600 dark:text-neutral-400 text-xs md:text-sm leading-relaxed">Our team designs and develops your website or software using the best technologies built for your business needs.</p>
                        </div>
                    </motion.div>

                    {/* Step 03 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="bg-white dark:bg-neutral-950/70 rounded-2xl md:rounded-3xl p-2 md:p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-slate-200/90 hover:border-slate-300 dark:border-white/[0.08] dark:hover:border-neutral-700 backdrop-blur-md transition-all duration-300 group"
                    >
                        <div className="aspect-[16/10] relative mb-3 bg-slate-50 dark:bg-black rounded-xl md:rounded-2xl border border-slate-100 dark:border-white/[0.06] overflow-hidden shrink-0 w-full">
                            <span className="absolute top-3 left-3 z-30 text-xs font-mono font-bold text-primary bg-white/95 dark:bg-neutral-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-muted-slate/40 shadow-sm">03</span>
                            <MediaPreview src={feedbackVid} alt="Feedback? Easy" preload="metadata" />
                        </div>
                        <div className="px-2 pb-2 pt-0.5">
                            <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white mb-1.5 tracking-tight">Feedback? Easy</h3>
                            <p className="text-slate-600 dark:text-neutral-400 text-xs md:text-sm leading-relaxed">You review the project and share feedback. We refine and improve everything until it matches your expectations perfectly.</p>
                        </div>
                    </motion.div>

                    {/* Step 04 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="bg-white dark:bg-neutral-950/70 rounded-2xl md:rounded-3xl p-2 md:p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-slate-200/90 hover:border-slate-300 dark:border-white/[0.08] dark:hover:border-neutral-700 backdrop-blur-md transition-all duration-300 group"
                    >
                        <div className="aspect-[16/10] relative mb-3 bg-slate-50 dark:bg-black rounded-xl md:rounded-2xl border border-slate-100 dark:border-white/[0.06] overflow-hidden shrink-0 w-full">
                            <span className="absolute top-3 left-3 z-30 text-xs font-mono font-bold text-secondary bg-white/95 dark:bg-neutral-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-muted-slate/40 shadow-sm">04</span>
                            <MediaPreview src={launchVid} alt="Launch & Ongoing Support" preload="metadata" />
                        </div>
                        <div className="px-2 pb-2 pt-0.5">
                            <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white mb-1.5 tracking-tight">Launch & Ongoing Support</h3>
                            <p className="text-slate-600 dark:text-neutral-400 text-xs md:text-sm leading-relaxed">We launch your website or system and stay available for support. We monitor performance, fix issues quickly, and provide updates to help your business grow.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Process;
