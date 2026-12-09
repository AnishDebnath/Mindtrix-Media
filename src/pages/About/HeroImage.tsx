import React from 'react';
import { motion } from 'framer-motion';
import { mediaUrl } from '@/utils/media';

const aboutImg = mediaUrl('about.jpg');

const AboutHeroImage: React.FC = () => {
    return (
        <div className="relative mb-12 md:mb-16">
            <div className="absolute -inset-4 bg-primary/20 blur-3xl opacity-10 -z-10 rounded-[3rem]"></div>

            <motion.div
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative rounded-2xl md:rounded-3xl overflow-hidden aspect-[16/9] md:aspect-[21/9] shadow-xl border border-slate-200/80 dark:border-white/10"
            >
                <img
                    src={aboutImg}
                    alt="Mindtrix Media team"
                    loading="lazy"
                    className="w-full h-full object-cover"
                />
            </motion.div>
        </div>
    );
};

export default AboutHeroImage;
