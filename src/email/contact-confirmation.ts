import { THEME } from '../theme.js';
import { renderConfirmationEmail } from './base.js';

export interface ContactConfirmationData {
    fullName: string;
    purpose: string;
}

export const contactConfirmationTemplate = ({ fullName, purpose }: ContactConfirmationData) =>
    renderConfirmationEmail({
        heading: 'Message Received!',
        fullName,
        bodyHtml: `<p style="color: ${THEME.muted}; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                Thank you for reaching out to <strong style="color: #ffffff;">Mindtrix Media</strong>. We've received your message regarding <span style="color: ${THEME.secondary}; font-weight: 600;">${purpose}</span> and our team will get back to you within 24 hours.
            </p>`,
        ctaLabel: "We'll talk soon!",
    });
