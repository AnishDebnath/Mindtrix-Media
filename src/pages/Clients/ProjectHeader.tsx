import React from 'react';
import { SectionHeader, TitleIconCapsule } from '@/components/ui';

const transformIcons = [
    { icon: 'auto_awesome', color: 'text-primary' },
    { icon: 'rocket_launch', color: 'text-secondary' },
    { icon: 'trending_up', color: 'text-primary' },
    { icon: 'handshake', color: 'text-secondary' },
];

const deployIcons = [
    { icon: 'deployed_code', color: 'text-secondary' },
    { icon: 'terminal', color: 'text-primary' },
    { icon: 'verified', color: 'text-secondary' },
    { icon: 'public', color: 'text-primary' },
];

const ProjectHeader: React.FC = () => (
    <SectionHeader
        badgeIcon="deployed_code"
        badgeLabel="Our Clients & Projects"
        title={
            <>
                Work Built{' '}
                <TitleIconCapsule icons={transformIcons} delay={0} />{' '}
                for{' '}
                <br className="hidden sm:inline" />
                <span className="text-primary">Clients</span>{' '}
                <TitleIconCapsule icons={deployIcons} delay={700} initialIndex={1} />{' '}
                <span className="text-secondary">Worldwide</span>
            </>
        }
        subtitle="A showcase of the websites, enterprise platforms, and digital systems we’ve engineered for our clients worldwide."
    />
);

export default ProjectHeader;
