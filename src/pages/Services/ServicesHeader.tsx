import React from 'react';
import { SectionHeader, TitleIconCapsule } from '@/components/ui';

const expertiseIcons = [
    { icon: 'code_blocks', color: 'text-primary' },
    { icon: 'brush', color: 'text-secondary' },
    { icon: 'devices', color: 'text-primary' },
    { icon: 'rocket_launch', color: 'text-secondary' },
];

const offerIcons = [
    { icon: 'layers', color: 'text-secondary' },
    { icon: 'auto_awesome', color: 'text-primary' },
    { icon: 'verified', color: 'text-secondary' },
    { icon: 'bolt', color: 'text-primary' },
];

const ServicesHeader: React.FC = () => (
    <SectionHeader
        badgeIcon="psychology"
        badgeLabel="Our Expertise"
        title={
            <>
                Services{' '}
                <TitleIconCapsule icons={expertiseIcons} delay={0} />{' '}
                <br className="hidden sm:inline" />
                <span className="text-primary">We</span>{' '}
                <TitleIconCapsule icons={offerIcons} delay={700} initialIndex={1} />{' '}
                <span className="text-secondary">Offer</span>
            </>
        }
        subtitle="From custom websites, e-commerce, CRM & ERP systems to SEO, maintenance, and creative branding—everything your business needs to grow and stand out."
    />
);

export default ServicesHeader;
