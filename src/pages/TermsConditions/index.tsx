import React from 'react';
import { LegalDocument } from '@/components/layout';
import { TitleIconCapsule } from '@/components/ui';
import { termsConditionsSections } from '@/data/legal';
import { useSEO } from '@/hooks';

const termsIcons = [
    { icon: 'gavel', color: 'text-primary' },
    { icon: 'description', color: 'text-secondary' },
    { icon: 'balance', color: 'text-primary' },
    { icon: 'verified', color: 'text-secondary' },
];

const agreementIcons = [
    { icon: 'handshake', color: 'text-secondary' },
    { icon: 'assignment', color: 'text-primary' },
    { icon: 'workspace_premium', color: 'text-secondary' },
    { icon: 'rule', color: 'text-primary' },
];

const TermsConditionsPage: React.FC = () => {
    useSEO({
        title: 'Terms & Conditions — Service Agreement & Licensing | Mindtrix Media',
        description: 'Review Mindtrix Media’s Terms & Conditions covering custom web & software development, free website prototypes, intellectual property, payments, and governing law.',
        keywords: 'Mindtrix Media terms and conditions, software development agreement, free prototype terms, intellectual property policy',
        canonicalPath: '/terms-and-conditions',
        ogTitle: 'Terms & Conditions — Mindtrix Media',
        ogDescription: 'Terms governing website use, custom software projects, free website prototypes, and Mindtrix Media digital product licenses.',
    });

    return (
        <LegalDocument
            badgeIcon="gavel"
            badgeLabel="Legal Agreement"
            title={
                <>
                    Clear Service{' '}
                    <TitleIconCapsule icons={termsIcons} delay={0} />{' '}
                    <br className="hidden sm:inline" />
                    <span className="text-primary">Terms &amp;</span>{' '}
                    <TitleIconCapsule icons={agreementIcons} delay={700} initialIndex={1} />{' '}
                    <span className="text-secondary">Conditions</span>
                </>
            }
            subtitle="Clear terms governing website usage, custom web & software projects, free prototypes, intellectual property, and product licensing."
            sections={termsConditionsSections}
            siblingLink={{
                label: 'Privacy Policy',
                to: '/privacy-policy',
                icon: 'verified_user',
            }}
        />
    );
};

export default TermsConditionsPage;
