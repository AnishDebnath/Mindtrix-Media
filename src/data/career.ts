import { SITE_CONTACT } from '@/constants/site';

export interface Opening {
    title: string;
    type: string;
    location: string;
    description: string;
    perks: string[];
    applyEmail: string;
    whatsapp?: string;
}

export const openings: Opening[] = [
    {
        title: 'Sales Executive (Female)',
        type: 'Freelance',
        location: 'Kolkata · Work From Home',
        description: 'Mindtrix Media is looking for a passionate, self-driven, and confident Female Sales Executive to join our growing team. If you enjoy meeting new people, building relationships, and helping businesses embrace digital transformation, this opportunity is for you.',
        perks: [
            'Commission-based role with unlimited earning potential.',
            'Female candidates only, based in Kolkata; graduate preferred.',
            'Fluent in English, Hindi & Bengali.',
            'Own laptop preferred.',
            'Strong communication, interpersonal & sales skills.',
            'Self-motivated; prior sales experience is a plus, not mandatory.',
        ],
        applyEmail: SITE_CONTACT.email,
        whatsapp: '918910092451',
    },
];