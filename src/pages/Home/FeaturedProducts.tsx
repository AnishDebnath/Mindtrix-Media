import React from 'react';
import { motion } from 'framer-motion';
import { ProjectSummaryCard } from '@/components/ui';
import TitleIconCapsule from '../../components/ui/TitleIconCapsule';
import ActionButton from '@/components/ui/ActionButton';
import { products } from '../../data/products';

const productIcons = [
    { icon: 'deployed_code', color: 'text-primary' },
    { icon: 'apps', color: 'text-secondary' },
    { icon: 'widgets', color: 'text-primary' },
    { icon: 'layers', color: 'text-secondary' },
];

const qualityIcons = [
    { icon: 'auto_awesome', color: 'text-secondary' },
    { icon: 'star', color: 'text-primary' },
    { icon: 'verified', color: 'text-secondary' },
    { icon: 'diamond', color: 'text-primary' },
];

interface FeaturedProductsProps {
    projectIds?: string[];
}

const FeaturedProducts: React.FC<FeaturedProductsProps> = ({ projectIds }) => {
    const featuredItems = projectIds
        ? projectIds.map(id => products.find(p => p.id === id)).filter((p): p is typeof products[0] => !!p)
        : products.filter(p => p.featured).slice(0, 4);

    return (
        <section className="py-8 md:py-12 2xl:py-16 bg-transparent" id="featured-products">
            <div className="max-w-7xl mx-auto px-4 md:px-8 2xl:px-20">
                <div className="text-center mb-10 md:mb-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-white/[0.12] bg-white dark:bg-neutral-900/60 backdrop-blur-md mb-4 shadow-sm"
                    >
                        <span className="text-primary font-semibold uppercase text-xs tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-rounded text-sm">folder_open</span> Featured Work
                        </span>
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight leading-tight"
                    >
                        Products{' '}
                        <TitleIconCapsule icons={productIcons} delay={0} />{' '}
                        <span className="text-primary">That Speak</span>{' '}
                        <TitleIconCapsule icons={qualityIcons} delay={700} initialIndex={1} />{' '}
                        <span className="text-secondary">for Themselves</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xs sm:text-sm text-slate-600 dark:text-neutral-400 max-w-xl mx-auto leading-relaxed font-normal"
                    >
                        Here's a glimpse of the digital platforms and systems we've engineered for our clients.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 max-w-7xl mx-auto">
                    {featuredItems.map((product, idx) => (
                        <ProjectSummaryCard
                            key={product.id}
                            id={product.id}
                            title={product.title}
                            client={product.client}
                            image={product.image}
                            index={idx}
                        />
                    ))}
                </div>

                <div className="mt-12 md:mt-16 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                    >
                        <ActionButton to="/clients">
                            Explore All Projects
                        </ActionButton>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default FeaturedProducts;
