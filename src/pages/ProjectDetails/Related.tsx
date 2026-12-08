import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import TitleIconCapsule from '../../components/ui/TitleIconCapsule';
import { ProjectSummaryCard } from '@/components/ui';

const moreIcons = [
    { icon: 'deployed_code', color: 'text-primary' },
    { icon: 'auto_awesome', color: 'text-secondary' },
    { icon: 'rocket_launch', color: 'text-primary' },
    { icon: 'layers', color: 'text-secondary' },
];

interface RelatedProject {
    id: string;
    title: string;
    client: string;
    image: string;
}

interface RelatedProjectsProps {
    projects: RelatedProject[];
}

const RelatedProjects: React.FC<RelatedProjectsProps> = ({ projects }) => {
    return (
        <div className="w-full">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex flex-col md:flex-row justify-between items-center md:items-end gap-4 md:gap-8 mb-8 md:mb-10"
            >
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                    More{' '}
                    <TitleIconCapsule icons={moreIcons} delay={0} />{' '}
                    <span className="text-primary">Projects</span>
                </h2>
                <Link to="/clients" className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-400 hover:text-primary transition-colors">
                    View All Projects
                    <span className="material-symbols-rounded text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                </Link>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {projects.map((p, idx) => (
                    <ProjectSummaryCard
                        key={p.id}
                        id={p.id}
                        title={p.title}
                        client={p.client}
                        image={p.image}
                        index={idx}
                    />
                ))}
            </div>
        </div>
    );
};

export default RelatedProjects;
