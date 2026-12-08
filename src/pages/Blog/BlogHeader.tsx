import React from 'react';
import { SectionHeader, TitleIconCapsule } from '@/components/ui';

const blogIcons = [
    { icon: 'edit_note', color: 'text-primary' },
    { icon: 'lightbulb', color: 'text-secondary' },
    { icon: 'article', color: 'text-primary' },
    { icon: 'auto_awesome', color: 'text-secondary' },
];

const BlogHeader: React.FC = () => (
    <SectionHeader
        badgeIcon="edit_note"
        badgeLabel="Blog & Resources"
        title={
            <>
                Digital Solutions{' '}
                <TitleIconCapsule icons={blogIcons} delay={0} />{' '}
                <span className="text-primary">&amp;</span>{' '}
                <span className="text-secondary">Strategy</span>
            </>
        }
        subtitle="Expert insights on custom software development, e-commerce scaling, and business process automation."
        className="text-center max-w-4xl mx-auto mb-10 md:mb-12"
    />
);

export default BlogHeader;
