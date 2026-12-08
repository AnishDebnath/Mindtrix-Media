import React from 'react';
import { Link } from 'react-router-dom';

interface ActionButtonProps {
    children: React.ReactNode;
    to?: string;
    href?: string;
    target?: string;
    rel?: string;
    type?: 'button' | 'submit' | 'reset';
    onClick?: () => void;
    disabled?: boolean;
    icon?: string;
    fullWidth?: boolean;
    iconSize?: 'sm' | 'md';
    rightSlot?: React.ReactNode;
    className?: string;
}

export const primaryBtnClass =
    'inline-flex items-center justify-center gap-2 bg-slate-950 hover:bg-primary text-white px-4 py-2 rounded-xl font-medium text-xs sm:text-sm shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200 group/btn whitespace-nowrap';

export const secondaryBtnClass =
    'inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 dark:bg-neutral-900/60 dark:hover:bg-neutral-800 text-slate-700 dark:text-neutral-300 px-4 py-2 rounded-xl border border-slate-200/80 dark:border-white/[0.1] font-medium text-xs sm:text-sm backdrop-blur-md hover:scale-[1.02] active:scale-95 transition-all group/btn whitespace-nowrap';

const baseClasses =
    'inline-flex items-center gap-2 bg-slate-950 hover:bg-primary text-white font-medium text-xs sm:text-sm pl-4 pr-1.5 py-1.5 rounded-xl transition-all duration-200 group shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed whitespace-nowrap';

/** Primary CTA pill button with trailing icon badge and shared primary hover effect. */
const ActionButton: React.FC<ActionButtonProps> = ({
    children,
    to,
    href,
    target,
    rel,
    type = 'button',
    onClick,
    disabled,
    icon = 'arrow_outward',
    fullWidth = false,
    iconSize = 'sm',
    rightSlot,
    className = '',
}) => {
    const layoutClasses = fullWidth ? 'w-full justify-between' : 'justify-center';
    const combinedClasses = `${baseClasses} ${layoutClasses} ${className}`.trim();
    const boxSize = iconSize === 'md' ? 'w-7 h-7' : 'w-6 h-6';

    const content = (
        <>
            <span>{children}</span>
            {rightSlot ?? (
                <div
                    className={`${boxSize} bg-white rounded-lg flex items-center justify-center text-slate-950 group-hover:text-primary transition-colors shrink-0`}
                >
                    <span className="material-symbols-rounded text-sm group-hover:rotate-45 transition-transform duration-300">
                        {icon}
                    </span>
                </div>
            )}
        </>
    );

    if (to) {
        return (
            <Link to={to} className={combinedClasses}>
                {content}
            </Link>
        );
    }

    if (href) {
        return (
            <a href={href} target={target} rel={rel} className={combinedClasses}>
                {content}
            </a>
        );
    }

    return (
        <button type={type} onClick={onClick} disabled={disabled} className={combinedClasses}>
            {content}
        </button>
    );
};

export default ActionButton;
