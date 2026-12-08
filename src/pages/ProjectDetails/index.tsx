import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { products, productItems } from '../../data/products';
import { prebuiltProjects } from '../../data/pre-built-projects';
import { CTA } from '../../components/sections';
import { MediaPreview } from '@/components/ui';
import useSEO from '../../utils/useSEO';
import ProjectDetailHeader from './Header';
import ProjectDetailContent from './Content';
import RelatedProjects from './Related';

const ProductDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const product = products.find(p => p.id === id);
    const { scrollYProgress } = useScroll();
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.05]);
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

    useSEO(
        product
            ? {
                title: (product as any).seo?.metaTitle || `${product.title.split(':')[0]} | Case Study â€” Mindtrix Media`,
                description: (product as any).seo?.metaDescription || product.description,
                keywords: (product as any).seo?.keywords?.join(', ') || `${product.title}, ${product.industry}, ${product.services.join(', ')}, Mindtrix Media case study`,
                canonicalPath: `/product/${product.id}`,
                ogTitle: (product as any).seo?.metaTitle || `${product.title.split(':')[0]} â€” Mindtrix Media Case Study`,
                ogDescription: (product as any).seo?.metaDescription || product.subtitle,
                ogImage: product.image,
                twitterImage: product.image,
                structuredData: {
                    '@context': 'https://schema.org',
                    '@type': 'CreativeWork',
                    name: product.title,
                    description: product.description,
                    url: `https://mindtrixmedia.com/product/${product.id}`,
                    image: product.image,
                    creator: { '@type': 'Organization', name: 'Mindtrix Media', url: 'https://mindtrixmedia.com' },
                    genre: product.industry,
                    keywords: product.services.join(', '),
                },
            }
            : {
                title: 'Product Not Found â€” Mindtrix Media',
                description: 'The product you are looking for could not be found.',
                canonicalPath: '/product',
            }
    );

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA] dark:bg-background-dark text-slate-900 dark:text-white">
                <div className="text-center">
                    <h1 className="text-4xl font-display font-bold mb-4">Product Not Found</h1>
                    <Link to="/product" className="text-primary hover:underline">Back to Products</Link>
                </div>
            </div>
        );
    }

    const moreProducts = products.filter(p => p.id !== product.id).slice(0, 2);

    return (
        <div className="pt-28 md:pt-36 2xl:pt-40 pb-0 relative">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <ProjectDetailHeader
                    productId={product.id}
                    title={product.title}
                    subtitle={product.subtitle}
                    liveLink={product.liveLink}
                    liveLabel={product.liveLabel}
                    buyLink={product.buyLink}
                    customiseLink={product.customiseLink}
                    isPrebuilt={prebuiltProjects.some(p => p.id === product.id)}
                    isProduct={productItems.some(p => p.id === product.id)}
                    logo={(product as any).logo}
                />

                <motion.div
                    style={{ scale: heroScale, opacity: heroOpacity }}
                    className="aspect-video w-full rounded-[1.5rem] overflow-hidden shadow-2xl mb-16 md:mb-24 ring-1 ring-slate-900/5 dark:ring-white/10"
                >
                    <MediaPreview src={product.image} alt={product.title} className="w-full h-full object-cover will-change-transform" />
                </motion.div>

                <ProjectDetailContent
                    description={product.description}
                    services={product.services}
                    client={product.client}
                    industry={product.industry}
                    year={product.year}
                    content={product.content}
                />

                <div className="border-t border-slate-200 dark:border-slate-800 my-16 w-full" />

                <RelatedProjects projects={moreProducts} />
            </div>
            <CTA />
        </div>
    );
};

export default ProductDetail;
