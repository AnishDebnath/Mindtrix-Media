import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MediaPreview from './MediaPreview';

interface ProjectSummaryCardProps {
    id: string;
    title: string;
    client: string;
    image: string;
    index: number;
}

/** Shared project preview card with 16:9 media frame and rotating arrow_outward badge. */
const ProjectSummaryCard: React.FC<ProjectSummaryCardProps> = ({ id, title, client, image, index }) => (
    <Link to={`/clients/${id}`} className="block h-full">
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover="hover"
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group bg-white dark:bg-neutral-950/70 rounded-2xl md:rounded-3xl p-2 md:p-2.5 pb-3 border border-slate-200/90 dark:border-white/[0.08] hover:border-slate-300 shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:shadow-md backdrop-blur-md transition-all duration-300 h-full"
        >
            <div className="relative aspect-video rounded-xl md:rounded-2xl overflow-hidden bg-slate-100 mb-2.5 md:mb-3 border border-slate-100 dark:border-white/[0.06]">
                <MediaPreview
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
            </div>

            <div className="px-2 flex justify-between items-end gap-4">
                <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-0.5 tracking-tight group-hover:text-primary transition-colors duration-300 truncate">
                        {title.split(':')[0]}
                    </h3>
                    <p className="text-muted-slate font-semibold text-xs md:text-sm truncate">{client}</p>
                </div>
                <div className="w-9 h-9 md:w-10 md:h-10 flex-shrink-0 rounded-xl border border-slate-300 dark:border-white/[0.1] bg-white dark:bg-neutral-900/60 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-all duration-300 overflow-hidden shadow-sm">
                    <motion.span
                        variants={{
                            initial: { rotate: 0 },
                            hover: { rotate: 45 },
                        }}
                        transition={{ duration: 0.3 }}
                        className="material-symbols-rounded text-slate-500 dark:text-neutral-300 group-hover:text-white transition-colors text-lg md:text-xl"
                    >
                        arrow_outward
                    </motion.span>
                </div>
            </div>
        </motion.div>
    </Link>
);

export default ProjectSummaryCard;
