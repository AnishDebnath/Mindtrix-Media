import { THEME } from '../theme.js';

interface AdminEmailField {
    label: string;
    value: string;
    href?: string;
}

interface AdminEmailOptions {
    heading: string;
    headerGradient: string;
    introText: string;
    cardBackground: string;
    cardBorder?: string;
    fields: AdminEmailField[];
    messageLabel: string;
    messageBody: string;
    messageBorderColor: string;
    email: string;
    phone: string;
    showQuickActionsLabel?: boolean;
}

/** Renders the shared admin notification email card with client fields and quick reply actions. */
export const renderAdminEmail = ({
    heading,
    headerGradient,
    introText,
    cardBackground,
    cardBorder = '',
    fields,
    messageLabel,
    messageBody,
    messageBorderColor,
    email,
    phone,
    showQuickActionsLabel = false,
}: AdminEmailOptions): string => {
    const cleanPhone = phone.replace(/\D/g, '');
    const fieldRows = fields
        .map((field, index) => {
            const margin = index < fields.length - 1 ? 'margin: 0 0 10px 0;' : 'margin: 0;';
            const renderedValue = field.href
                ? `<a href="${field.href}" style="color: #FF5C00; text-decoration: none;">${field.value}</a>`
                : field.value;
            return `<p style="${margin}"><strong>${field.label}:</strong> ${renderedValue}</p>`;
        })
        .join('\n                ');

    return `
    <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #f1f1f1; box-shadow: 0 4px 20px rgba(0,0,0,0.05);">
        <div style="background: ${headerGradient}; padding: 22px 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">${heading}</h1>
        </div>
        <div style="padding: 24px 36px;">
            <p style="color: #666; font-size: 16px; margin: 0 0 20px 0;">${introText}</p>
            <div style="background: ${cardBackground}; padding: 25px; border-radius: 12px; margin-bottom: 30px;${cardBorder}">
                ${fieldRows}
            </div>
            <div style="border-left: 4px solid ${messageBorderColor}; padding-left: 20px; margin: 30px 0;">
                <p style="margin: 0 0 10px 0; color: #111; font-weight: 600;">${messageLabel}:</p>
                <p style="margin: 0; color: #444; line-height: 1.6; white-space: pre-wrap;">${messageBody}</p>
            </div>
            <div style="margin-top: 24px; border-top: 1px solid #eee; padding-top: 20px;">
                ${showQuickActionsLabel ? '<p style="color: #111; font-weight: 600; margin-bottom: 15px; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Quick Actions:</p>' : ''}
                <a href="mailto:${email}" style="background: #111; color: #fff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; display: inline-block; margin-right: 10px; margin-bottom: 10px;">Reply to Client</a>
                <a href="https://wa.me/${cleanPhone}" style="background: #25D366; color: #fff; padding: 12px 20px; border-radius: 8px; text-decoration: none; font-weight: 600; font-size: 14px; display: inline-block; margin-bottom: 10px;">WhatsApp Reply</a>
            </div>
        </div>
        <div style="background: #f8f9fa; padding: 16px 20px; text-align: center; border-top: 1px solid #f1f1f1;">
            <p style="margin: 0; color: #888; font-size: 13px;">&copy; ${new Date().getFullYear()} Mindtrix Media. All rights reserved.</p>
        </div>
    </div>`;
};

interface ConfirmationEmailOptions {
    heading: string;
    fullName: string;
    bodyHtml: string;
    ctaLabel: string;
}

/** Renders the shared dark-themed client confirmation email card. */
export const renderConfirmationEmail = ({
    heading,
    fullName,
    bodyHtml,
    ctaLabel,
}: ConfirmationEmailOptions): string => `
    <div style="font-family: 'Inter', Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0A0A; border-radius: 16px; overflow: hidden; border: 1px solid #1A1A1A; box-shadow: 0 4px 30px rgba(0,0,0,0.5);">
        <div style="background: linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 100%); padding: 22px 30px; text-align: center; border-bottom: 1px solid #222;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">${heading}</h1>
        </div>
        <div style="padding: 24px 36px; text-align: center;">
            <h2 style="color: #ffffff; margin: 0 0 15px 0; font-size: 22px;">Hi ${fullName},</h2>
            ${bodyHtml}
            <div style="display: inline-block; background: ${THEME.secondary}; color: #0A0A0A; padding: 14px 28px; border-radius: 10px; text-decoration: none; font-weight: 700; font-size: 16px;">${ctaLabel}</div>
        </div>
        <div style="background: linear-gradient(135deg, #111111 0%, #0A0A0A 100%); padding: 16px 20px; text-align: center; border-top: 1px solid #1A1A1A;">
            <p style="margin: 0; color: #64748B; font-size: 13px;">&copy; ${new Date().getFullYear()} Mindtrix Media. All rights reserved.</p>
        </div>
    </div>`;
