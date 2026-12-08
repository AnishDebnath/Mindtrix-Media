import React, { lazy, Suspense } from 'react';
import AboutHeader from './Header';
import AboutHeroImage from './HeroImage';
import AboutValues from './Values';
import AboutStats from './Stats';
import AboutTeam from './Team';
import { BrandShowcase } from '../../components/sections';
import useSEO from '../../utils/useSEO';

const WhyChooseUs = lazy(() => import('../../components/sections/WhyChooseUs'));
const ProductTestimonials = lazy(() => import('../../components/sections/ProductTestimonials'));
const CTA = lazy(() => import('../../components/sections/CTA'));

const AboutPage: React.FC = () => {
    useSEO({
        title: 'About Mindtrix Media | Web & Software Development Agency â€” Kolkata, India',
        description: 'Meet the team behind Mindtrix Media â€” a website and software development agency based in Kolkata, India. We build CRM, ERP, e-commerce & SaaS solutions for businesses worldwide.',
        keywords: 'about Mindtrix Media, web development agency Kolkata, software development team India, digital agency about us, CRM ERP development agency',
        canonicalPath: '/about',
        ogTitle: 'About Mindtrix Media â€” Our Mission, Vision & Team',
        ogDescription: 'We are a Kolkata-based digital agency building professional websites, CRM, ERP & SaaS products for companies worldwide. Learn our story and meet our team.',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            name: 'About Mindtrix Media',
            url: 'https://mindtrixmedia.com/about',
            description: 'A Kolkata-based web and software development agency specialising in CRM, ERP, SaaS, and e-commerce solutions for global businesses.',
            publisher: {
                '@type': 'Organization',
                name: 'Mindtrix Media',
                url: 'https://mindtrixmedia.com',
            },
        },
    });
    return (
        <div className="pt-28 md:pt-36 2xl:pt-40 pb-0 relative">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
                    backgroundSize: '24px 24px'
                }}>
            </div>

            <div className="pb-8 md:pb-12 2xl:pb-16 max-w-7xl mx-auto px-4 md:px-8 2xl:px-20 relative z-10">
                <AboutHeader />
                <div className="mb-10 md:mb-12">
                    <BrandShowcase />
                </div>
                <AboutHeroImage />
                <AboutStats />
            </div>
            <AboutValues />
            <AboutTeam />
            <Suspense fallback={null}>
                <WhyChooseUs />
                <ProductTestimonials />
                <CTA />
            </Suspense>
        </div>
    );
};

export default AboutPage;
