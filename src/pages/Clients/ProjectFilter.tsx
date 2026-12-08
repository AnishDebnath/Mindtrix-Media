import React from 'react';
import { FilterBar } from '@/components/ui';
import { categories } from '../../data/products';

interface ProductFilterProps {
    activeCategory: string;
    setActiveCategory: (category: string) => void;
}

const getCategoryIcon = (cat: string) => {
    const lower = cat.toLowerCase();
    if (lower.includes('website') || lower.includes('web')) return 'language';
    if (lower.includes('ecommerce') || lower.includes('e-commerce')) return 'shopping_bag';
    if (lower.includes('erp') || lower.includes('crm') || lower.includes('software')) return 'dashboard';
    return 'widgets';
};

const categoryOptions = categories.map((cat) => ({
    id: cat,
    label: cat,
    icon: getCategoryIcon(cat),
}));

const ProductFilter: React.FC<ProductFilterProps> = ({ activeCategory, setActiveCategory }) => (
    <FilterBar
        options={categoryOptions}
        activeId={activeCategory}
        onChange={setActiveCategory}
        layoutId="activeClientFilterPill"
    />
);

export default ProductFilter;
