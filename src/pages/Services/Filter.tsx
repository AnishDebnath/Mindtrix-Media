import React from 'react';
import { FilterBar } from '@/components/ui';

interface ServiceFilterProps {
    activeCategory: 'Development' | 'Creative';
    setActiveCategory: (category: 'Development' | 'Creative') => void;
}

const serviceCategories = [
    { id: 'Development', label: 'Development', icon: 'code_blocks' },
    { id: 'Creative', label: 'Creative', icon: 'palette' },
];

const ServiceFilter: React.FC<ServiceFilterProps> = ({ activeCategory, setActiveCategory }) => (
    <FilterBar
        options={serviceCategories}
        activeId={activeCategory}
        onChange={(id) => setActiveCategory(id as 'Development' | 'Creative')}
        layoutId="activeServiceFilterPill"
    />
);

export default ServiceFilter;
