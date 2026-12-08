import React from 'react';
import { FilterBar } from '@/components/ui';

const categoryTabs = [
    { id: 'all', label: 'All Products', icon: 'grid_view' },
    { id: 'erp', label: 'RentalOne', icon: 'directions_car' },
    { id: 'media', label: 'Digital Album', icon: 'photo_camera' },
    { id: 'events', label: 'Digital Invitation', icon: 'celebration' },
];

interface ProductsFilterProps {
    selectedCategory: string;
    onSelectCategory: (id: string) => void;
}

export const ProductsFilter: React.FC<ProductsFilterProps> = ({
    selectedCategory,
    onSelectCategory,
}) => {
    return (
        <FilterBar
            options={categoryTabs}
            activeId={selectedCategory}
            onChange={onSelectCategory}
            layoutId="activeProductFilterPill"
            className="mb-8 md:mb-10"
            scrollable
        />
    );
};

export default ProductsFilter;
