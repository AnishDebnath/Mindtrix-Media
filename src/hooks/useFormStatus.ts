import { useState, useRef, useEffect, useCallback } from 'react';

export type FormSubmitStatus = 'idle' | 'sending' | 'success' | 'error' | 'invalid';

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

export default useFormStatus;
