const CREATIVE_BASE_URL = (import.meta.env.IMAGEKIT_BASE_URL || '').replace(/\/+$/, '');
const MEDIA_BASE_URL = (import.meta.env.IMAGEKIT_MEDIA_BASE_URL || '').replace(/\/+$/, '');

const buildUrl = (base: string, path: string): string => {
    if (!base) return '';
    const cleanPath = path.replace(/^\/+/, '');
    const encoded = cleanPath.split('/').map(encodeURIComponent).join('/');
    const isVideo = /\.(mp4|webm|mov)$/i.test(cleanPath);
    return isVideo ? `${base}/${encoded}` : `${base}/${encoded}?tr=f-auto,q-auto`;
};

export const mediaUrl = (path: string): string => buildUrl(MEDIA_BASE_URL, path);

export const creativeVideoUrl = (path: string): string => buildUrl(CREATIVE_BASE_URL, `videos/${path.replace(/^\/+/, '')}`);
