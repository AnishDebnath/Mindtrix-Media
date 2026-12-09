import { renderAdminEmail } from './base.js';

export interface ContactAdminData {
    fullName: string;
    email: string;
    phone: string;
    purpose: string;
    message: string;
}

export const contactAdminTemplate = ({ fullName, email, phone, purpose, message }: ContactAdminData) =>
    renderAdminEmail({
        heading: 'New Contact Submission',
        headerGradient: 'linear-gradient(135deg, #111111 0%, #333333 100%)',
        introText: "You've received a new message through the website contact.",
        cardBackground: '#f8f9fa',
        fields: [
            { label: 'Full Name', value: fullName },
            { label: 'Email', value: email, href: `mailto:${email}` },
            { label: 'Phone', value: phone, href: `tel:${phone}` },
            { label: 'Purpose', value: purpose },
        ],
        messageLabel: 'Message',
        messageBody: message,
        messageBorderColor: '#FF5C00',
        email,
        phone,
    });
