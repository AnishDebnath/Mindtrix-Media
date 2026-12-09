import React, { useEffect, useRef, useState } from 'react';

export const isVideoAsset = (src?: string): boolean => /\.mp4(\?.*)?$/i.test(src || '');

const getVideoPoster = (src?: string): string | undefined => {
    if (!src || !src.includes('ik.imagekit.io')) return undefined;
    const base = src.split('?')[0];
    return `${base}/ik-thumbnail.jpg?tr=f-auto,q-75,w-960`;
};

interface MediaPreviewProps {
    src?: string;
    alt: string;
    className?: string;
    preload?: 'auto' | 'metadata' | 'none';
    loading?: 'lazy' | 'eager';
}

/** Renders a lazy-loaded muted loop video for `.mp4` assets or a lazy `<img>` otherwise, falling back to a black screen if missing or errored. */
const MediaPreview: React.FC<MediaPreviewProps> = ({
    src,
    alt,
    className = 'w-full h-full object-cover',
    preload = 'auto',
    loading = 'lazy',
}) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [hasError, setHasError] = useState(false);
    const [shouldLoadVideo, setShouldLoadVideo] = useState(loading === 'eager');
    const isVideo = isVideoAsset(src);

    useEffect(() => {
        setHasError(false);
        setShouldLoadVideo(loading === 'eager');
    }, [src, loading]);

    useEffect(() => {
        const video = videoRef.current;
        if (!isVideo || !video || shouldLoadVideo) return;

        if (typeof IntersectionObserver === 'undefined') {
            setShouldLoadVideo(true);
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setShouldLoadVideo(true);
                    observer.disconnect();
                }
            },
            { rootMargin: '400px' }
        );

        observer.observe(video);
        return () => observer.disconnect();
    }, [isVideo, shouldLoadVideo, src]);

    useEffect(() => {
        const video = videoRef.current;
        if (!isVideo || !video || hasError || !shouldLoadVideo) return;

        video.muted = true;
        video.defaultMuted = true;
        const tryPlay = () => {
            video.play().catch(() => {});
        };

        tryPlay();
        video.addEventListener('canplay', tryPlay);
        return () => video.removeEventListener('canplay', tryPlay);
    }, [isVideo, src, hasError, shouldLoadVideo]);

    if (!src || hasError) {
        return <div className={`${className} bg-black`} role="img" aria-label={alt} />;
    }

    if (isVideo) {
        return (
            <video
                ref={videoRef}
                src={shouldLoadVideo ? src : undefined}
                poster={getVideoPoster(src)}
                autoPlay={shouldLoadVideo}
                loop
                muted
                playsInline
                preload={shouldLoadVideo ? preload : 'none'}
                onError={() => setHasError(true)}
                className={className}
            />
        );
    }

    return <img src={src} alt={alt} loading={loading} decoding="async" onError={() => setHasError(true)} className={className} />;
};

export default MediaPreview;
