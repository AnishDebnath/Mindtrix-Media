import React from 'react';
import { SectionHeader, TitleIconCapsule } from '@/components/ui';

const careerIcons = [
    { icon: 'groups', color: 'text-primary' },
    { icon: 'rocket_launch', color: 'text-secondary' },
    { icon: 'work', color: 'text-primary' },
    { icon: 'auto_awesome', color: 'text-secondary' },
];

const CareerHeader: React.FC = () => (
    <SectionHeader
        badgeIcon="groups"
        badgeLabel="Careers"
        title={
            <>
                Grow With Us{' '}
                <TitleIconCapsule icons={careerIcons} delay={0} />{' '}
                <span className="text-primary">Build The</span>{' '}
                <span className="text-secondary">Future</span>
            </>
        }
        subtitle="We're a Kolkata-based digital agency building websites, CRM, ERP & SaaS products. Explore career opportunities with us."
        className="text-center max-w-4xl mx-auto mb-10 md:mb-12"
    />
);

export default CareerHeader;
