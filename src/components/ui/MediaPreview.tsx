import React from 'react';

export const isVideoAsset = (src?: string): boolean => /\.mp4(\?.*)?$/i.test(src || '');

interface MediaPreviewProps {
    src?: string;
    alt: string;
    className?: string;
    preload?: 'auto' | 'metadata' | 'none';
    loading?: 'lazy' | 'eager';
}

/** Renders an auto-playing muted loop video for `.mp4` assets or an `<img>` otherwise. */
const MediaPreview: React.FC<MediaPreviewProps> = ({
    src,
    alt,
    className = 'w-full h-full object-cover',
    preload = 'none',
    loading = 'lazy',
}) => {
    if (isVideoAsset(src)) {
        return (
            <video
                src={src}
                autoPlay
                loop
                muted
                playsInline
                preload={preload}
                className={className}
            />
        );
    }

    return <img src={src} alt={alt} loading={loading} className={className} />;
};

export default MediaPreview;
