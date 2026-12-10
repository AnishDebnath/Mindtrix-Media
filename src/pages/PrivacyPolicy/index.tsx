import React from 'react';
import { LegalDocument } from '@/components/layout';
import { TitleIconCapsule } from '@/components/ui';
import { privacyPolicySections } from '@/data/legal';
import { useSEO } from '@/hooks';

const privacyIcons = [
    { icon: 'shield', color: 'text-primary' },
    { icon: 'lock', color: 'text-secondary' },
    { icon: 'verified_user', color: 'text-primary' },
    { icon: 'security', color: 'text-secondary' },
];

const trustIcons = [
    { icon: 'policy', color: 'text-secondary' },
    { icon: 'encrypted', color: 'text-primary' },
    { icon: 'privacy_tip', color: 'text-secondary' },
    { icon: 'admin_panel_settings', color: 'text-primary' },
];

const PrivacyPolicyPage: React.FC = () => {
    useSEO({
        title: 'Privacy Policy — DPDP Act, GDPR & Data Protection | Mindtrix Media',
        description: 'Read Mindtrix Media’s Privacy Policy explaining how we collect, protect, and process personal data in compliance with India’s DPDP Act 2023, GDPR, and CCPA.',
        keywords: 'Mindtrix Media privacy policy, DPDP Act 2023 compliance, GDPR data protection, website privacy notice',
        canonicalPath: '/privacy-policy',
        ogTitle: 'Privacy Policy — Mindtrix Media',
        ogDescription: 'How Mindtrix Media collects, uses, and protects your personal data under DPDP Act 2023, GDPR, and CCPA.',
    });

    return (
        <LegalDocument
            badgeIcon="verified_user"
            badgeLabel="Data Protection"
            title={
                <>
                    Your Data{' '}
                    <TitleIconCapsule icons={privacyIcons} delay={0} />{' '}
                    <br className="hidden sm:inline" />
                    <span className="text-primary">Privacy</span>{' '}
                    <TitleIconCapsule icons={trustIcons} delay={700} initialIndex={1} />{' '}
                    <span className="text-secondary">Policy</span>
                </>
            }
            subtitle="How Mindtrix Media collects, processes, and safeguards your personal data in compliance with the DPDP Act 2023, GDPR, and CCPA."
            sections={privacyPolicySections}
            siblingLink={{
                label: 'Terms & Conditions',
                to: '/terms-and-conditions',
                icon: 'gavel',
            }}
        />
    );
};

export default PrivacyPolicyPage;
