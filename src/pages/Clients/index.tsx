import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useSearchParams, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import ProjectCard from './ProjectCard';
import ProjectHeader from './ProjectHeader';
import ProjectFilter from './ProjectFilter';
import { categories } from '../../data/products';
import { clientProjects } from '../../data/clients';
import { prebuiltProjects } from '../../data/pre-built-projects';
import useSEO from '../../utils/useSEO';

// Lazy Components
const FreePrototype = lazy(() => import('../../components/sections/FreePrototype'));
const Process = lazy(() => import('../../components/sections/Process'));
const ProductTestimonials = lazy(() => import('../../components/sections/ProductTestimonials'));
const CTA = lazy(() => import('../../components/sections/CTA'));

const ProductPage: React.FC = () => {
    const [searchParams] = useSearchParams();
    const location = useLocation();
    const navigate = useNavigate();
    const initialCategory = location.pathname === '/pre-built'
        ? categories[1]
        : searchParams.get('category');

    // Check if the query category exists in our categories list
    const validInitialCategory = initialCategory && categories.includes(initialCategory)
        ? initialCategory
        : categories[0];

    const [activeCategory, setActiveCategory] = useState(validInitialCategory);

    const handleCategoryChange = (category: string) => {
        setActiveCategory(category);
        navigate(category === categories[1] ? '/pre-built' : '/clients', { replace: true });
    };

    useSEO({
        title: 'Clients & Case Studies | Engineered Projects — Mindtrix Media',
        description: 'Explore Mindtrix Media\'s portfolio of real client case studies and custom-built digital solutions — from e-commerce stores to ERP and CRM systems.',
        keywords: 'Mindtrix clients, client case studies, custom website portfolio, web design portfolio, e-commerce templates, corporate website design',
        canonicalPath: '/clients',
        ogTitle: 'Clients & Case Studies | Mindtrix Media',
        ogDescription: 'Real-world digital platforms and systems we’ve engineered for industry leaders worldwide.',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Clients & Case Studies — Mindtrix Media',
            url: 'https://mindtrixmedia.com/clients',
            description: 'A showcase of client transformations and custom digital solutions built by Mindtrix Media.',
            publisher: { '@type': 'Organization', name: 'Mindtrix Media', url: 'https://mindtrixmedia.com' },
        },
    });

    // Update state if URL changes - e.g. when clicking a link from another page
    useEffect(() => {
        if (location.pathname === '/pre-built') {
            setActiveCategory(categories[1]);
            return;
        }
        const categoryFromUrl = searchParams.get('category');
        if (categoryFromUrl && categories.includes(categoryFromUrl)) {
            setActiveCategory(categoryFromUrl);
        } else {
            setActiveCategory(categories[0]);
        }
    }, [searchParams, location.pathname]);

    const filteredProducts = activeCategory === "Clients"
        ? clientProjects
        : prebuiltProjects;

    return (
        <div className="pt-28 md:pt-36 2xl:pt-40 pb-0 relative">
            <div className="pb-0 max-w-7xl mx-auto px-4 md:px-8 2xl:px-20 relative z-10">
                <ProjectHeader />
                <ProjectFilter
                    activeCategory={activeCategory}
                    setActiveCategory={handleCategoryChange}
                />

                <motion.div
                    layout
                    className="flex flex-col max-w-6xl mx-auto"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProducts.map((product, index) => (
                            <ProjectCard key={product.title} product={product} index={index} />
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

export default ProductPage;
