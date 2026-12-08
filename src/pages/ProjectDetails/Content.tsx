import React from 'react';
import { motion } from 'framer-motion';

interface ProjectDetailContentProps {
    description: string;
    services: string[];
    client: string;
    industry: string;
    year: string;
    content: any[];
}

const ProjectDetailContent: React.FC<ProjectDetailContentProps> = ({
    description,
    services,
    client,
    industry,
    year,
    content,
}) => {
    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mx-auto max-w-5xl px-4 md:px-0"
            >
                <h2 className="text-3xl md:text-[40px] font-display font-bold text-slate-900 dark:text-white mb-8 tracking-tight">Overview</h2>
                <p className="text-[14px] md:text-[16px] text-slate-500 dark:text-slate-400 font-normal leading-[1.8] mb-10">
                    {description}
                </p>

                <div className="mb-14">
                    <h3 className="flex items-center gap-3 text-primary text-[12px] md:text-[14px] font-bold uppercase tracking-widest mb-4">
                        <span className="w-6 h-[1px] bg-primary inline-block"></span>What we did</h3>
                    <ul className="list-disc pl-5 space-y-2 text-[14px] md:text-[16px] text-slate-500 dark:text-slate-400 font-light">
                        {services.map((s, i) => (
                            <li key={i} className="pl-2">{s}</li>
                        ))}
                    </ul>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-14 border-y border-slate-200 dark:border-white/10 py-8 md:py-12">
                    <div className="flex flex-col text-left">
                        <h3 className="flex items-center gap-3 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
                            <span className="w-6 h-[1px] bg-primary inline-block"></span>Client</h3>
                        <span className="text-[14px] md:text-[16px] font-medium text-slate-900 dark:text-white">{client}</span>
                    </div>
                    <div className="flex flex-col text-left">
                        <h3 className="flex items-center gap-3 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
                            <span className="w-6 h-[1px] bg-primary inline-block"></span>Industry</h3>
                        <span className="text-[14px] md:text-[16px] font-medium text-slate-900 dark:text-white">{industry}</span>
                    </div>
                    <div className="flex flex-col text-left">
                        <h3 className="flex items-center gap-3 text-primary text-[10px] font-bold uppercase tracking-widest mb-2">
                            <span className="w-6 h-[1px] bg-primary inline-block"></span>Year</h3>
                        <span className="text-[14px] md:text-[16px] font-medium text-slate-900 dark:text-white">{year}</span>
                    </div>
                </div>
            </motion.div>

            <div className="mx-auto mb-20 md:mb-32 space-y-10 md:space-y-16">
                {content.map((block, index) => {
                    if (block.type === 'text' || block.type === 'results') {
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-100px" }}
                                className="flex flex-col gap-6 px-4 md:px-0"
                            >
                                {block.title && (
                                    <div className="flex items-center gap-3">
                                        <h3 className="flex items-center gap-3 text-primary text-[12px] md:text-[14px] font-bold uppercase tracking-widest">
                                            <span className="w-6 h-[1px] bg-primary inline-block"></span>{block.title}</h3>
                                    </div>
                                )}
                                <p className="leading-relaxed text-slate-800 dark:text-slate-200 text-[14px] md:text-[16px]">
                                    {block.body}
                                </p>
                            </motion.div>
                        );
                    } else if (block.type === 'image') {
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-100px" }}
                                className={`aspect-video w-full rounded-[1.2rem] overflow-hidden shadow-2xl ring-1 ring-slate-900/5 dark:ring-white/10 ${block.className}`}
                            >
                                <img src={block.src} alt={block.alt || `${client} project preview`} loading="lazy" className="w-full h-full object-cover" />
                            </motion.div>
                        );
                    } else if (block.type === 'grid') {
                        return (
                            <div key={index} className="grid md:grid-cols-2 gap-6 md:gap-8">
                                {block.images.map((img: any, i: number) => {
                                    const imgSrc = typeof img === 'string' ? img : img.src;
                                    const imgAlt = typeof img === 'string' ? `${client} project showcase ${i + 1}` : (img.alt || `${client} project showcase ${i + 1}`);
                                    return (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 40 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true, margin: "-50px" }}
                                            transition={{ delay: i * 0.2 }}
                                            className="rounded-[1.2rem] overflow-hidden shadow-xl ring-1 ring-slate-900/5 dark:ring-white/10 aspect-video"
                                        >
                                            <img src={imgSrc} alt={imgAlt} loading="lazy" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                                        </motion.div>
                                    );
                                })}
                            </div>
                        );
                    }
                    return null;
                })}
            </div>
        </>
    );
};

export default ProjectDetailContent;
