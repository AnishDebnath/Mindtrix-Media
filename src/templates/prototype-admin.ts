import { renderAdminEmail } from './base.js';

export interface PrototypeAdminData {
    fullName: string;
    email: string;
    phone: string;
    projectType: string;
    website?: string;
    description: string;
}

export const prototypeAdminTemplate = ({ fullName, email, phone, projectType, website, description }: PrototypeAdminData) =>
    renderAdminEmail({
        heading: 'New Prototype Request',
        headerGradient: 'linear-gradient(135deg, #FF5C00 0%, #FF8A00 100%)',
        introText: 'High Priority: A new prototype has been requested from the website.',
        cardBackground: '#fff8f5',
        cardBorder: ' border: 1px solid #ffe4d6;',
        fields: [
            { label: 'Full Name', value: fullName },
            { label: 'Email', value: email, href: `mailto:${email}` },
            { label: 'Phone', value: phone, href: `tel:${phone}` },
            { label: 'Project Type', value: projectType },
            { label: 'Current Website', value: website || 'Not provided' },
        ],
        messageLabel: 'Project Description',
        messageBody: description,
        messageBorderColor: '#111',
        email,
        phone,
        showQuickActionsLabel: true,
    });
