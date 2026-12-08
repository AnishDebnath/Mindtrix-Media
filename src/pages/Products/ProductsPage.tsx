import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useSEO from '../../utils/useSEO';
import { FilterBar, SectionHeader, TitleIconCapsule } from '@/components/ui';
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

                <SectionHeader
                    badgeIcon="widgets"
                    badgeLabel="Our Products"
                    title={
                        <>
                            Software{' '}
                            <TitleIconCapsule icons={scaleIcons} delay={0} />{' '}
                            <span className="text-primary">&</span>{' '}
                            <br className="hidden sm:inline" />
                            <span className="text-primary">Digital</span>{' '}
                            <TitleIconCapsule icons={leadIcons} delay={700} initialIndex={1} />{' '}
                            <span className="text-secondary">Products</span>
                        </>
                    }
                    subtitle="Digital products engineered by Mindtrix Media—from RentalOne rental management software to interactive Digital Albums and Digital Invitations."
                />

                <FilterBar
                    options={categoryTabs}
                    activeId={selectedCategory}
                    onChange={setSelectedCategory}
                    layoutId="activeProductFilterPill"
                    className="mb-8 md:mb-10"
                    scrollable
                />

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
