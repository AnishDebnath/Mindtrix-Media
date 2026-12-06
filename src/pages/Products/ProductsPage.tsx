import React, { useState, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import useSEO from '../../utils/useSEO';
import TitleIconCapsule from '../../components/ui/TitleIconCapsule';
import ProjectCard from '../Clients/ProjectCard';
import { productItems } from '../../data/products';

const ProductTestimonials = lazy(() => import('../../components/sections/ProductTestimonials'));
const CTA = lazy(() => import('../../components/sections/CTA'));

const scaleIcons = [
    { icon: 'deployed_code', color: 'text-primary' },
    { icon: 'rocket_launch', color: 'text-secondary' },
    { icon: 'auto_awesome', color: 'text-primary' },
    { icon: 'apps', color: 'text-secondary' },
];

const leadIcons = [
    { icon: 'trending_up', color: 'text-secondary' },
    { icon: 'terminal', color: 'text-primary' },
    { icon: 'verified', color: 'text-secondary' },
    { icon: 'bolt', color: 'text-primary' },
];

import rentaloneLogo from '@/assets/brand logo/rentalone.png';
import tphLogo from '@/assets/brand logo/the-photographer-house.png';
import goldLogo from '@/assets/brand logo/rajkiya-jewellers.png';
import charuLogo from '@/assets/brand logo/charu-enterprises.png';
import crhLogo from '@/assets/brand logo/camera-rental-house.png';
import garulinkLogo from '@/assets/brand logo/gaurlink.png';

interface ProductItem {
    id: string;
    title: string;
    category: 'erp' | 'media' | 'events' | 'crm';
    categoryLabel: string;
    status: 'Live in Production' | 'Coming Soon' | 'Beta Preview';
    logo: string;
    description: string;
    features: string[];
    path: string;
    external?: boolean;
}

const productList: ProductItem[] = [
    {
        id: 'rentalone',
        title: 'RentAlone Mobility & Fleet ERP',
        category: 'erp',
        categoryLabel: 'ERP & Fleet',
        status: 'Coming Soon',
        logo: rentaloneLogo,
        description: 'End-to-end car & fleet rental automation architecture with real-time GPS telematics, automated bookings, digital KYC, and maintenance tracking.',
        features: ['Live Fleet GPS', 'Automated Dispatch', 'Dynamic Rate Engine', 'Digital Driver KYC'],
        path: '/product/car-rental-erp'
    },
    {
        id: 'digital-album',
        title: 'Digital Album Cloud Studio',
        category: 'media',
        categoryLabel: 'Media & Studio',
        status: 'Coming Soon',
        logo: tphLogo,
        description: 'Cloud-native interactive presentation platform for professional studios and photographers. Instant proofing, client feedback, and secure delivery.',
        features: ['Ultra-Fast CDN', 'Interactive Proofing', 'Dynamic Watermarking', 'WhatsApp Sharing'],
        path: '/product/the-photographers-house'
    },
    {
        id: 'digital-invitation',
        title: 'Digital Invitation & RSVP Engine',
        category: 'events',
        categoryLabel: 'Events & RSVP',
        status: 'Coming Soon',
        logo: goldLogo,
        description: 'Interactive multimedia invitation platform for high-end weddings, VIP galas, and corporate summits with live RSVP tracking and QR guest check-in.',
        features: ['Custom Micro-Site', 'Live RSVP Sync', 'QR Ticket Check-In', 'Google Maps / Calendar'],
        path: '/free-prototype'
    }
];

const categoryTabs = [
    { id: 'all', label: 'All Products', icon: 'grid_view' },
    { id: 'erp', label: 'RentalOne', icon: 'directions_car' },
    { id: 'media', label: 'Digital Album', icon: 'photo_camera' },
    { id: 'events', label: 'Digital Invitation', icon: 'celebration' }
];

export const ProductsPage: React.FC = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>('all');

    useSEO({
        title: 'Mindtrix Media Products — RentalOne, Digital Album & Digital Invitation',
        description: 'Explore Mindtrix Media digital products: RentalOne rental management software, Digital Album interactive photo keepsakes, and mobile-first Digital Invitations.',
        keywords: 'RentalOne, rental management software, digital album, online photo album, digital invitation, mobile event invitation',
        canonicalPath: '/products'
    });

    const getProductCategory = (id: string) => {
        if (id === 'rentalone-rental-management-software') return 'erp';
        if (id === 'digital-album') return 'media';
        if (id === 'digital-invitation') return 'events';
        return 'all';
    };

    const filteredProducts = selectedCategory === 'all'
        ? productItems
        : productItems.filter(item => getProductCategory(item.id) === selectedCategory);

    return (
        <div className="pt-28 md:pt-36 2xl:pt-40 pb-0 relative bg-[#F8FAFC] dark:bg-black text-slate-900 dark:text-white min-h-screen">
            {/* Top Container */}
            <div className="max-w-7xl mx-auto px-4 md:px-8 2xl:px-20 relative z-10">

                {/* Hero Header (Same as Clients Page Header) */}
                <div className="text-center mb-10 md:mb-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/[0.12] bg-white dark:bg-neutral-900/60 backdrop-blur-md shadow-sm mb-4"
                    >
                        <span className="text-primary font-semibold uppercase text-xs tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-rounded text-sm">widgets</span> Our Products
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight leading-tight text-slate-900 dark:text-white max-w-3xl mx-auto mb-3"
                    >
                        Software{' '}
                        <TitleIconCapsule icons={scaleIcons} delay={0} />{' '}
                        <span className="text-primary">&</span>{' '}
                        <br className="hidden sm:inline" />
                        <span className="text-primary">Digital</span>{' '}
                        <TitleIconCapsule icons={leadIcons} delay={700} initialIndex={1} />{' '}
                        <span className="text-secondary">Products</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed font-normal px-4"
                    >
                        Digital products engineered by Mindtrix Media—from RentalOne rental management software to interactive Digital Albums and Digital Invitations.
                    </motion.p>
                </div>

                {/* Filter Tabs (Same scrollable segmented pill bar as Marquee/Home) */}
                <div className="flex justify-center mb-8 md:mb-10 px-4">
                    <div
                        className="inline-flex items-center gap-1 sm:gap-1.5 p-1 rounded-2xl bg-white dark:bg-neutral-900/60 border border-slate-300 dark:border-white/[0.12] shadow-sm backdrop-blur-md max-w-full overflow-x-auto no-scrollbar scrollbar-none touch-pan-x select-none"
                    >
                        {categoryTabs.map((tab) => {
                            const isActive = selectedCategory === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    onClick={(e) => {
                                        setSelectedCategory(tab.id);
                                        e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                                    }}
                                    className={`group relative flex items-center justify-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl text-[14px] font-semibold tracking-tight transition-all duration-200 whitespace-nowrap select-none cursor-pointer shrink-0 ${isActive
                                        ? 'text-white'
                                        : 'text-slate-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-900'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeProductFilterPill"
                                            className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                                            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                                        />
                                    )}
                                    <span
                                        className={`material-symbols-rounded text-sm relative z-10 transition-colors ${isActive ? 'text-white' : 'text-slate-400 dark:text-neutral-500 group-hover:text-primary dark:group-hover:text-primary'
                                            }`}
                                    >
                                        {tab.icon}
                                    </span>
                                    <span className="relative z-10">{tab.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Products Stack (Same card design as Clients Page ProjectCard) */}
                <motion.div
                    layout
                    className="flex flex-col max-w-6xl mx-auto"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product, index) => (
                            <ProjectCard key={product.id} product={product} index={index} />
                        ))}
                    </AnimatePresence>
                </motion.div>

            </div>

            <Suspense fallback={null}>
                <ProductTestimonials />
                <CTA />
            </Suspense>
        </div>
    );
};

export default ProductsPage;
