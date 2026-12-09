import { mediaUrl, creativeVideoUrl } from '@/utils/media';

const customWebsiteDevImg = mediaUrl('services/custom-website-development.jpg');
const ecommerceSolutionsImg = mediaUrl('services/ecommerce-solutions.jpg');
const responsiveWebDesignImg = mediaUrl('services/responsive-web-design.jpg');
const seoPerformanceImg = mediaUrl('services/seo-website-performance-optimization.jpg');
const brandingConsultingImg = mediaUrl('services/branding-consulting.jpg');
const websiteMaintenanceImg = mediaUrl('services/website-maintenance-support.jpg');
const websiteMigrationImg = mediaUrl('services/website-migration-upgrade.jpg');
const crmSystemImg = mediaUrl('services/crm-system-development.jpg');
const erpSoftwareImg = mediaUrl('services/erp-software-development.jpg');
const businessWebsiteImg = mediaUrl('services/business-website-development.jpg');

export const servicesList = [
    {
        title: "Custom Website Development",
        description: "We build professional, fast business websites from scratch. Every site is designed to look great, load quickly, and turn visitors into paying customers.",
        image: customWebsiteDevImg,
        tags: ["SEO Optimized", "Mobile Responsive", "High Performance"]
    },
    {
        title: "E-commerce Solutions",
        description: "Launch a secure, high-converting online store. We build e-commerce websites with smooth payment processing, inventory management, and a great shopping experience.",
        image: ecommerceSolutionsImg,
        tags: ["Payment Integration", "Inventory Control", "Mobile-First"]
    },
    {
        title: "Responsive Web Design",
        description: "Your website must look perfect on every device. We design fully responsive websites that adapt to phones, tablets, and desktops without losing quality.",
        image: responsiveWebDesignImg,
        tags: ["Mobile Friendly", "All Screen Sizes", "Modern UI"]
    },
    {
        title: "SEO & Website Performance Optimization",
        description: "We make your website faster and more visible on Google. Our SEO and performance services include speed optimization, Core Web Vitals fixes, and technical SEO audits.",
        image: seoPerformanceImg,
        tags: ["Core Web Vitals", "SEO Audit", "Speed Optimization"]
    },
    {
        title: "Branding & UI/UX Consulting",
        description: "Good design builds trust. We help you create a consistent brand identity and user-friendly interface that makes your business look professional and credible.",
        image: brandingConsultingImg,
        tags: ["Brand Identity", "UI Design", "UX Strategy"]
    },
    {
        title: "Website Maintenance & Support",
        description: "We keep your website updated, secure, and running smoothly. Our maintenance plans include security patches, content updates, bug fixes, and performance checks.",
        image: websiteMaintenanceImg,
        tags: ["Security Updates", "Bug Fixes", "Ongoing Support"]
    },
    {
        title: "Website Migration & Upgrade",
        description: "Moving to a new platform or upgrading your old website? We handle complete website migrations without data loss, downtime, or broken links.",
        image: websiteMigrationImg,
        tags: ["Zero Downtime", "Data Integrity", "Platform Migration"]
    },
    {
        title: "CRM System Development",
        description: "We build custom CRM systems that help you manage clients, track leads, and automate follow-ups. Everything your sales team needs, built exactly for your workflow.",
        image: crmSystemImg,
        tags: ["Lead Tracking", "Sales Automation", "Client Dashboard"]
    },
    {
        title: "ERP Software Development",
        description: "Connect your inventory, finance, HR, and operations into one system. Our custom ERP platforms give your team real-time data and help your business run smoothly.",
        image: erpSoftwareImg,
        tags: ["Inventory & Finance", "HR Management", "Live Reporting"]
    },
    {
        title: "Business Website Development",
        description: "A professional business website that builds trust and drives enquiries. We create clean, fast, and SEO-ready websites that represent your brand online.",
        image: businessWebsiteImg,
        tags: ["Professional Design", "Lead Generation", "SEO Ready"]
    }
];

export const creativeServices = [
    {
        id: 'ai-powered-product-advertising',
        badge: 'AI Advertising',
        title: 'AI-Powered Product Advertising',
        description: 'Turn product photos into cinematic video ads that boost sales.',
        features: ['Cinematic Product Commercials', 'Scroll-Stopping Social Ads', 'High-Converting Campaigns'],
        videoSrc: creativeVideoUrl('fashion/luxury-perfume-noir-splash.mp4'),
    },
    {
        id: 'product-photography-ai-image-creation',
        badge: 'Product Visuals',
        title: 'Product Photography & AI Image Creation',
        description: 'Studio-quality photos with realistic AI backgrounds and lighting.',
        features: ['Studio Shots & Retouching', 'AI Lifestyle Environments', 'Clean Background Replacement'],
        videoSrc: creativeVideoUrl('beauty/mens-luxury-perfume-nocturne.mp4'),
    },
    {
        id: 'social-media-reels-video-content',
        badge: 'Social Media',
        title: 'Social Media Reels & Video Content',
        description: 'Engaging 9:16 reels for Instagram, TikTok, and YouTube Shorts.',
        features: ['Instagram Reels & Shorts', 'Viral Product Hooks', 'Weekly Ready-to-Post Content'],
        videoSrc: creativeVideoUrl('fashion/fashion-model-lookbook.mp4'),
    },
    {
        id: 'digital-advertising-creatives',
        badge: 'Digital Advertising',
        title: 'Digital Advertising Creatives',
        description: 'High-converting ad creatives for Meta, Google, and TikTok.',
        features: ['Feed & Story Ads', 'Google & YouTube Creatives', 'Offer & Discount Banners'],
        videoSrc: creativeVideoUrl('beauty/beauty-lipstick-spotlight.mp4'),
    },
    {
        id: 'ai-spokesperson-ugc-videos',
        badge: 'AI Video Solutions',
        title: 'AI Spokesperson & UGC-Style Videos',
        description: 'Photorealistic AI presenters and authentic UGC product reviews.',
        features: ['AI Presenter Videos', 'Creator-Style UGC Reviews', 'Product Explainer Demos'],
        videoSrc: creativeVideoUrl('fashion/sukoon-wellness-essentials.mp4'),
    },
    {
        id: 'ecommerce-product-content',
        badge: 'E-commerce',
        title: 'E-commerce Product Content',
        description: 'Clear product callouts, lifestyle shots, and shop banners.',
        features: ['Amazon & Shopify Images', 'Feature Callout Infographics', 'Store Banners & Catalogs'],
        videoSrc: creativeVideoUrl('fashion/streetwear-tee-technical.mp4'),
    },
    {
        id: 'brand-identity-graphic-design',
        badge: 'Brand Design',
        title: 'Brand Identity & Graphic Design',
        description: 'Custom logo, premium packaging, and brand marketing graphics.',
        features: ['Logo & Visual Identity', 'Packaging & Label Design', 'Marketing Flyers & Graphics'],
        videoSrc: creativeVideoUrl('commercials/gourmet-food-branding.mp4'),
    },
    {
        id: 'brand-campaign-creative-strategy',
        badge: 'Creative Strategy',
        title: 'Brand Campaign & Creative Strategy',
        description: 'Campaign concepts, viral video scripts, and sales ad copy.',
        features: ['Creative Concepts & Direction', 'Launch & Seasonal Campaigns', 'Ad Scripts & Copywriting'],
        videoSrc: creativeVideoUrl('fashion/paris-fashion-runway.mp4'),
    },
];
