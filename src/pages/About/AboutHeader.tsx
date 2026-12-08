import React from 'react';
import { SectionHeader, TitleIconCapsule } from '@/components/ui';

const digitalIcons = [
    { icon: 'language', color: 'text-primary' },
    { icon: 'devices', color: 'text-secondary' },
    { icon: 'code_blocks', color: 'text-primary' },
    { icon: 'bolt', color: 'text-secondary' },
];

const partnerIcons = [
    { icon: 'handshake', color: 'text-secondary' },
    { icon: 'verified', color: 'text-primary' },
    { icon: 'rocket_launch', color: 'text-secondary' },
    { icon: 'public', color: 'text-primary' },
];

const AboutHeader: React.FC = () => (
    <SectionHeader
        badgeIcon="rocket_launch"
        badgeLabel="Our Mission"
        title={
            <>
                We&apos;re Your Digital{' '}
                <TitleIconCapsule icons={digitalIcons} delay={0} />{' '}
                <br className="hidden sm:inline" />
                <span className="text-primary">Solutions</span>{' '}
                <TitleIconCapsule icons={partnerIcons} delay={700} initialIndex={1} />{' '}
                <span className="text-secondary">Partner</span>
            </>
        }
        subtitle="Mindtrix Media is a website and software development creative agency based in Kolkata, India. We build professional business websites, e-commerce stores, CRM systems, and ERP platforms for businesses worldwide."
    />
);

export default AboutHeader;
