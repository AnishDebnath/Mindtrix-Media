import { useState, useRef, useEffect, useCallback } from 'react';

export type FormSubmitStatus = 'idle' | 'sending' | 'success' | 'error' | 'invalid';

export const formInputClass =
    'w-full bg-white dark:bg-neutral-900/60 border border-slate-300 dark:border-white/10 rounded-xl px-4 py-2.5 text-xs sm:text-sm text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 shadow-sm';

/** Manages form submission status with automatic 5s reset for terminal feedback states. */
export const useFormStatus = () => {
    const [status, setStatus] = useState<FormSubmitStatus>('idle');
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, []);

    const setTransientStatus = useCallback((next: Exclude<FormSubmitStatus, 'idle' | 'sending'>) => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setStatus(next);
        timerRef.current = setTimeout(() => setStatus('idle'), 5000);
    }, []);

    return { status, setStatus, setTransientStatus };
};
