import React from 'react';
import { SectionHeader, TitleIconCapsule } from '@/components/ui';

const scaleIcons = [
    { icon: 'deployed_code', color: 'text-primary' },
    { icon: 'rocket_launch', color: 'text-secondary' },
    { icon: 'auto_awesome', color: 'text-primary' },
    { icon: 'apps', color: 'text-secondary' },
];

const leadIcons = [
    { icon: 'trending_up', color: 'text-secondary' },
    { icon: 'terminal', color: 'text-primary' },
    { icon: 'verified', color: 'text-secondary' },
    { icon: 'bolt', color: 'text-primary' },
];

export const ProductsHeader: React.FC = () => {
    return (
        <SectionHeader
            badgeIcon="widgets"
            badgeLabel="Our Products"
            title={
                <>
                    Software{' '}
                    <TitleIconCapsule icons={scaleIcons} delay={0} />{' '}
                    <span className="text-primary">&</span>{' '}
                    <br className="hidden sm:inline" />
                    <span className="text-primary">Digital</span>{' '}
                    <TitleIconCapsule icons={leadIcons} delay={700} initialIndex={1} />{' '}
                    <span className="text-secondary">Products</span>
                </>
            }
            subtitle="Digital products engineered by Mindtrix Media—from RentalOne rental management software to interactive Digital Albums and Digital Invitations."
        />
    );
};

export default ProductsHeader;
