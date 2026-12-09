import React, { lazy, Suspense } from 'react';
import PrototypeInfo from './Info';
import PrototypeForm from './Form';
import useSEO from '../../hooks/useSEO';

const Process = lazy(() => import('../../components/sections/Process'));
const FAQ = lazy(() => import('../../components/sections/FAQ'));
const CTA = lazy(() => import('../../components/sections/CTA'));

const FreePrototypePage: React.FC = () => {
    useSEO({
        title: 'Free Website Prototype — See Your New Site Before You Pay | Mindtrix Media',
        description: 'Get a high-fidelity prototype of your new website completely free before any development starts. No strings attached. Mindtrix Media delivers a visual preview so you sign with confidence.',
        keywords: 'free website prototype, free web design mockup, website design preview, risk-free web development, Mindtrix Media free prototype, website before you pay',
        canonicalPath: '/free-prototype',
        ogTitle: 'Get a Free Website Prototype — Zero Risk | Mindtrix Media',
        ogDescription: 'We design a detailed prototype of your website before you pay anything. See it, love it, then we build it. Completely free — no hidden conditions.',
        structuredData: {
            '@context': 'https://schema.org',
            '@type': 'Offer',
            name: 'Free Website Prototype',
            description: 'Mindtrix Media offers a completely free high-fidelity website prototype before any development contract is signed.',
            price: '0',
            priceCurrency: 'USD',
            url: 'https://mindtrixmedia.com/free-prototype',
            seller: { '@type': 'Organization', name: 'Mindtrix Media', url: 'https://mindtrixmedia.com' },
            availability: 'https://schema.org/InStock',
        },
    });

    return (
        <div className="flex flex-col pt-28 md:pt-36 2xl:pt-40">
            <div className="relative">
                <div className="pb-12 md:pb-20 2xl:pb-24 max-w-7xl mx-auto px-4 md:px-8 2xl:px-20 relative z-10 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
                        <PrototypeInfo />

                        <div className="relative h-full flex flex-col justify-center">
                            <PrototypeForm />
                        </div>
                    </div>
                </div>
            </div>

            <Suspense fallback={null}>
                <Process />
            </Suspense>
            <Suspense fallback={null}>
                <FAQ />
            </Suspense>
            <Suspense fallback={null}>
                <CTA />
            </Suspense>
        </div>
    );
};

export default FreePrototypePage;
