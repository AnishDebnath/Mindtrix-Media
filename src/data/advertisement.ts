import { SITE_URLS } from '@/constants/site';
import { mediaUrl } from '@/utils/media';

const freePrototypeImg = mediaUrl('free-prototype.png');
const customWebsiteImg = mediaUrl('services/responsive-web-design.jpg');
const brandingImg = mediaUrl('creative.jpg');
const digitalAlbumImg = mediaUrl('products/digital-album/cover.jpg');
const digitalInvitationImg = mediaUrl('products/digital-invitation/cover.jpg');
const rentalOneImg = mediaUrl('products/rentalone/introducing-rentalone.jpg');

export interface AdvertisementSlide {
    id: string;
    tabLabel: string;
    tabIcon: string;
    badgeLabel: string;
    headingStart: string;
    headingHighlight: string;
    useCapsules?: boolean;
    description: string;
    highlights: string[];
    primaryLabel: string;
    primaryIcon: string;
    primaryTo: string;
    primaryExternal?: boolean;
    secondaryLabel: string;
    secondaryIcon: string;
    secondaryTo: string;
    secondaryExternal?: boolean;
    image: string;
    tagLabel: string;
}

export const advertisementSlides: AdvertisementSlide[] = [
    {
        id: 'free-prototype',
        tabLabel: 'Free Prototype',
        tabIcon: 'verified_user',
        badgeLabel: 'Our Unique Guarantee',
        headingStart: 'See It First.',
        headingHighlight: 'Build It',
        useCapsules: true,
        description:
            "Most agencies ask you to pay first. We don't. Before development starts, we build a free, working prototype of your website or system. You see how it works, share feedback, then we build.",
        highlights: ['Zero upfront risk', 'Interactive UI preview', 'Fast turnaround'],
        primaryLabel: 'Get Your Free Prototype',
        primaryIcon: 'rocket_launch',
        primaryTo: '/free-prototype',
        secondaryLabel: 'Explore Services',
        secondaryIcon: 'design_services',
        secondaryTo: '/services',
        image: freePrototypeImg,
        tagLabel: 'Free Working Prototype',
    },
    {
        id: 'website-system-dev',
        tabLabel: 'Web & Systems',
        tabIcon: 'code_blocks',
        badgeLabel: 'Web & System Development',
        headingStart: 'Custom Websites.',
        headingHighlight: 'Smart Systems',
        description:
            'We build custom websites, e-commerce platforms, CRM portals, and ERP systems tailored to your business—fast, SEO-ready, and engineered to scale.',
        highlights: ['Custom Web Apps', 'CRM & ERP Systems', 'SEO-First Architecture'],
        primaryLabel: 'Explore Services',
        primaryIcon: 'code_blocks',
        primaryTo: '/services',
        secondaryLabel: 'View Our Works',
        secondaryIcon: 'visibility',
        secondaryTo: '/clients',
        image: customWebsiteImg,
        tagLabel: 'Tailored Development',
    },
    {
        id: 'creative-studio',
        tabLabel: 'Creative Studio',
        tabIcon: 'palette',
        badgeLabel: 'Creative Division',
        headingStart: 'Brand &',
        headingHighlight: 'Creative Studio',
        description:
            'We handle the complete creative side of your business—brand identity, visual storytelling, social campaigns, and high-converting design assets that make your brand stand out.',
        highlights: ['Brand Identity', 'Visual Campaigns', 'Creative Direction'],
        primaryLabel: 'Visit Creative Studio',
        primaryIcon: 'palette',
        primaryTo: SITE_URLS.creative,
        primaryExternal: true,
        secondaryLabel: 'Talk to Us',
        secondaryIcon: 'chat',
        secondaryTo: '/contact',
        image: brandingImg,
        tagLabel: 'Mindtrix Creative',
    },
    {
        id: 'digital-album',
        tabLabel: 'Digital Album',
        tabIcon: 'photo_album',
        badgeLabel: 'Digital Product',
        headingStart: 'Interactive',
        headingHighlight: 'Digital Albums',
        description:
            'Turn milestone moments into an elegant, shareable digital keepsake. Built for photographers, studios, and families with full-screen cinematic spreads and private sharing.',
        highlights: ['Page-Turning Viewer', 'Multi-Album Collections', 'Private Link Sharing'],
        primaryLabel: 'Explore Digital Album',
        primaryIcon: 'photo_album',
        primaryTo: '/product/digital-album',
        secondaryLabel: 'Get Digital Album',
        secondaryIcon: 'auto_awesome',
        secondaryTo: '/contact?product=digital-album',
        image: digitalAlbumImg,
        tagLabel: 'Interactive Keepsake',
    },
    {
        id: 'digital-invitation',
        tabLabel: 'Digital Invite',
        tabIcon: 'celebration',
        badgeLabel: 'Digital Product',
        headingStart: 'Mobile-First',
        headingHighlight: 'Digital Invitations',
        description:
            'Turn an event invitation into an immersive, shareable digital story—complete with personal photos, live countdowns, event schedules, one-tap calendar save, and venue directions.',
        highlights: ['Mobile-First Story', 'Live Countdown & Schedule', 'Maps & Calendar Save'],
        primaryLabel: 'Explore Digital Invitation',
        primaryIcon: 'celebration',
        primaryTo: '/product/digital-invitation',
        secondaryLabel: 'Get Digital Invitation',
        secondaryIcon: 'mail',
        secondaryTo: '/contact?product=digital-invitation',
        image: digitalInvitationImg,
        tagLabel: 'Events & Celebrations',
    },
    {
        id: 'rentalone',
        tabLabel: 'RentalOne',
        tabIcon: 'directions_car',
        badgeLabel: 'Rental Software',
        headingStart: 'Scale With',
        headingHighlight: 'RentalOne',
        description:
            'All-in-one rental management software for equipment and vehicle rental businesses. Manage online bookings, real-time inventory, QR code verification, and checkouts in one platform.',
        highlights: ['Online Rental Bookings', 'QR Asset Tracking', 'Checkout & Returns'],
        primaryLabel: 'Explore RentalOne',
        primaryIcon: 'directions_car',
        primaryTo: '/product/rentalone-rental-management-software',
        secondaryLabel: 'Visit Site',
        secondaryIcon: 'open_in_new',
        secondaryTo: 'https://rentalone.in/',
        secondaryExternal: true,
        image: rentalOneImg,
        tagLabel: 'Rental Management SaaS',
    },
];
