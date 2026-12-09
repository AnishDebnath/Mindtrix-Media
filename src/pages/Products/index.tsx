import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useSEO from '../../hooks/useSEO';
import { ProjectCard } from '@/components/product';
import { productItems } from '../../data/products';
import ProductsHeader from './Header';
import ProductsFilter from './Filter';

const ProductTestimonials = lazy(() => import('../../components/sections/ProductTestimonials'));
const CTA = lazy(() => import('../../components/sections/CTA'));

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
            <div className="max-w-7xl mx-auto px-4 md:px-8 2xl:px-20 relative z-10">
                <ProductsHeader />

                <ProductsFilter
                    selectedCategory={selectedCategory}
                    onSelectCategory={setSelectedCategory}
                />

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
