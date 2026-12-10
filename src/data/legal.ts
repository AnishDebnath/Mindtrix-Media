import { SITE_CONTACT, SITE_URLS } from '@/constants/site';

export interface LegalSection {
    id: string;
    title: string;
    paragraphs: string[];
    bullets?: string[];
}

export const LEGAL_LAST_UPDATED = 'December 10, 2026';

export const privacyPolicySections: LegalSection[] = [
    {
        id: 'introduction',
        title: 'Introduction & Regulatory Scope',
        paragraphs: [
            `Mindtrix Media ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. This Privacy Policy explains how we collect, use, store, and safeguard information when you visit ${SITE_URLS.main} or request our software, website, or creative services.`,
            'Our data handling practices align with India’s Digital Personal Data Protection (DPDP) Act, 2023, the European Union / UK General Data Protection Regulation (GDPR), and the California Consumer Privacy Act (CCPA/CPRA), as applicable.',
        ],
    },
    {
        id: 'data-collected',
        title: 'Personal Data We Collect',
        paragraphs: [
            'We only collect personal data that you voluntarily provide or that is strictly necessary to operate and secure our website:',
        ],
        bullets: [
            'Identity & Contact Information: Name, email address, phone number, and company or brand name submitted via our Contact or Free Prototype forms.',
            'Project & Inquiry Details: Project scope, service preferences, timeline, and brief descriptions you share with us.',
            'Technical & Delivery Metadata: Standard server logs (IP address, browser type, device viewport) and CDN delivery logs required to serve pages and media securely.',
        ],
    },
    {
        id: 'purpose-legal-basis',
        title: 'Purpose & Legal Basis for Processing',
        paragraphs: [
            'Under the DPDP Act, 2023 and GDPR Article 6, we process your personal data strictly on the basis of your explicit consent when submitting forms, to take pre-contractual steps at your request, or for legitimate business operations:',
        ],
        bullets: [
            'Designing and delivering your Free Website Prototype or preparing custom software/web proposals.',
            'Responding to inquiries, scheduling consultations, and providing ongoing client support.',
            'Sending transactional confirmation emails for form submissions you initiate.',
            'Preventing spam, abuse, and security incidents across our web infrastructure.',
        ],
    },
    {
        id: 'third-party-processors',
        title: 'Third-Party Infrastructure & Data Sharing',
        paragraphs: [
            'We never sell, rent, or trade your personal information to third-party advertisers or data brokers. We rely on vetted infrastructure providers solely to run our website and communications:',
        ],
        bullets: [
            'Resend: Transactional email delivery for Contact and Free Prototype notifications.',
            'Vercel: Edge hosting and serverless API execution.',
            'ImageKit: Fast, secure delivery of website images and product showcase videos.',
        ],
    },
    {
        id: 'retention-security',
        title: 'Data Retention & Security Safeguards',
        paragraphs: [
            'We retain inquiry and project records only for as long as necessary to fulfill the purpose for which they were collected, maintain active client relationships, or comply with applicable tax and statutory obligations.',
            'All data in transit is encrypted via HTTPS/TLS, environment credentials are strictly isolated on the server, and access to client inquiries is restricted to authorized Mindtrix Media personnel.',
        ],
    },
    {
        id: 'cookies-storage',
        title: 'Cookies & Local Browser Storage',
        paragraphs: [
            'We use minimal essential browser storage (such as interface preferences) to ensure the website functions smoothly across devices. We do not deploy invasive cross-site advertising trackers.',
        ],
    },
    {
        id: 'your-rights',
        title: 'Your Privacy Rights & Consent Withdrawal',
        paragraphs: [
            'Depending on your jurisdiction (including DPDP Act, GDPR, and CCPA), you have the right to:',
        ],
        bullets: [
            'Access a summary of the personal data we hold about you.',
            'Request correction or updating of inaccurate or incomplete information.',
            'Request erasure of your personal data where retention is no longer legally required.',
            'Withdraw consent for future communications at any time by contacting us.',
        ],
    },
    {
        id: 'grievance-contact',
        title: 'Grievance Redressal & Contact',
        paragraphs: [
            `To exercise any privacy right, withdraw consent, or raise a data protection concern, please contact our team at ${SITE_CONTACT.email} or call ${SITE_CONTACT.phoneDisplay} (${SITE_CONTACT.location}). We review and respond to all verified requests within statutory timelines.`,
        ],
    },
];

export const termsConditionsSections: LegalSection[] = [
    {
        id: 'acceptance',
        title: 'Acceptance of Terms',
        paragraphs: [
            `By accessing ${SITE_URLS.main} or engaging Mindtrix Media for website development, custom CRM/ERP software, e-commerce solutions, digital products, or creative services, you agree to be bound by these Terms & Conditions, governed by the Indian Contract Act, 1872 and the Information Technology Act, 2000.`,
        ],
    },
    {
        id: 'services-prototype',
        title: 'Services & Free Prototype Offer',
        paragraphs: [
            'Mindtrix Media provides bespoke web design, full-stack software development (CRM, ERP, SaaS), e-commerce platforms, digital products (RentalOne, Digital Album, Digital Invitation), and brand creative services.',
        ],
        bullets: [
            'Free Website Prototype: Our complimentary prototype is a visual design concept created before development begins so you can evaluate our direction with zero financial commitment.',
            'Full production development, source code delivery, and hosting setup begin only after formal scope approval and agreed milestone payment.',
        ],
    },
    {
        id: 'client-responsibilities',
        title: 'Client Responsibilities & Content',
        paragraphs: [
            'Clients are responsible for providing accurate business information, brand assets, copy, and timely feedback during project milestones.',
            'You represent that all logos, text, images, and materials supplied to Mindtrix Media do not infringe third-party copyrights, trademarks, or applicable laws.',
        ],
    },
    {
        id: 'fees-payments',
        title: 'Fees, Milestones & Third-Party Costs',
        paragraphs: [
            'Project pricing, milestone schedules, and revision rounds are defined in each accepted proposal or invoice.',
        ],
        bullets: [
            'Work progresses in agreed phases upon receipt of the corresponding milestone payment.',
            'Third-party services (domain registration, cloud hosting, paid APIs, email providers, payment gateways) are billed directly by the respective provider unless explicitly included in your agreement.',
        ],
    },
    {
        id: 'intellectual-property',
        title: 'Intellectual Property & Product Licenses',
        paragraphs: [
            'Upon full and final payment of all agreed project fees, ownership of custom-built website deliverables and client-specific code transfers to the client.',
            'Mindtrix Media retains ownership of proprietary pre-built frameworks, reusable utilities, and commercial products—including RentalOne, Digital Album, and Digital Invitation—which are licensed under their respective subscription or usage terms. We also reserve the right to showcase completed non-confidential work in our portfolio.',
        ],
    },
    {
        id: 'confidentiality',
        title: 'Confidentiality & Non-Disclosure',
        paragraphs: [
            'Both parties agree to keep non-public business strategies, credentials, pricing, and proprietary technical details strictly confidential and not disclose them to unauthorized third parties.',
        ],
    },
    {
        id: 'warranties-liability',
        title: 'Warranties & Limitation of Liability',
        paragraphs: [
            'We engineer software using modern best practices and provide post-launch support as defined in your service plan. However, this website and its materials are provided on an "as available" basis.',
            'To the maximum extent permitted by applicable law, Mindtrix Media shall not be liable for indirect, incidental, or consequential damages, or outages caused by third-party hosting, DNS, payment, or CDN providers. Total aggregate liability shall not exceed the fees paid by the client for the specific service giving rise to the claim.',
        ],
    },
    {
        id: 'termination',
        title: 'Suspension, Termination & Cancellations',
        paragraphs: [
            'Either party may terminate an active engagement in writing if the other party commits a material breach that remains uncured within 14 days of written notice. Completed work delivered up to the termination date remains billable according to the agreed milestones.',
        ],
    },
    {
        id: 'governing-law',
        title: 'Governing Law & Jurisdiction',
        paragraphs: [
            `These Terms & Conditions are governed by and construed in accordance with the laws of India. Any disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts in ${SITE_CONTACT.location}.`,
        ],
    },
    {
        id: 'contact',
        title: 'Contact Information',
        paragraphs: [
            `For questions regarding these Terms & Conditions, project contracts, or licensing, reach us at ${SITE_CONTACT.email} or ${SITE_CONTACT.phoneDisplay}.`,
        ],
    },
];
