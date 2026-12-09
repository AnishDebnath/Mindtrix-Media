import { THEME } from '../theme.js';
import { renderConfirmationEmail } from './base.js';

export interface PrototypeConfirmationData {
    fullName: string;
    projectType: string;
}

export const prototypeConfirmationTemplate = ({ fullName, projectType }: PrototypeConfirmationData) =>
    renderConfirmationEmail({
        heading: 'Prototype Requested!',
        fullName,
        bodyHtml: `<p style="color: ${THEME.muted}; font-size: 16px; line-height: 1.6; margin-bottom: 16px;">
                Thank you for requesting a prototype for your <span style="color: ${THEME.secondary}; font-weight: 600;">${projectType}</span> project. Our creative team has been notified and we're already starting to look into your requirements.
            </p>
            <p style="color: #64748B; font-size: 14px; margin-bottom: 20px;">
                We'll reach out to you shortly to discuss the next steps.
            </p>`,
        ctaLabel: 'Talk to you soon!',
    });
