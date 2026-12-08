import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useAnimationFrame } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MediaPreview } from '@/components/ui';
import { clientProjects } from '../../data/clients';
import { prebuiltProjects } from '../../data/pre-built-projects';
import { rentalOne, digitalAlbum, digitalInvitation } from '../../data/products';

interface CarouselItem {
    id: string | number;
    title: string;
    category: string;
    img: string;
    link: string;
}

const categories = [
    { id: 'live-projects', label: 'Live-Projects', icon: 'public' },
    { id: 'pre-built-projects', label: 'Pre-built Projects', icon: 'inventory_2' },
    { id: 'rentalone', label: 'RentalOne', icon: 'directions_car' },
    { id: 'digital-album', label: 'Digital Album', icon: 'photo_library' },
    { id: 'digital-invitation', label: 'Digital Invitation', icon: 'celebration' },
];

const itemsMap: Record<string, CarouselItem[]> = {
    'live-projects': clientProjects.map((p) => ({
        id: p.id,
        title: p.client || p.title,
        category: p.industry || p.category,
        img: p.image,
        link: `/clients/${p.id}`
    })),
    'pre-built-projects': prebuiltProjects.map((p) => ({
        id: p.id,
        title: p.title,
        category: p.industry || p.category,
        img: p.image,
        link: `/clients/${p.id}`
    })),
    'rentalone': (() => {
        const shortTitles = [
            "RentalOne Overview",
            "Product Discovery",
            "Booking Management",
            "QR Verification",
            "Asset Tracking",
            "Handover & Returns",
            "Business Dashboard",
            "Complete Ecosystem",
        ];
        return rentalOne.content
            .filter((b): b is { type: string; src: string; alt?: string } => b.type === 'image' && Boolean(b.src))
            .map((b, idx) => ({
                id: `rentalone-${idx}`,
                title: shortTitles[idx] || rentalOne.title,
                category: rentalOne.industry,
                img: b.src,
                link: `/product/${rentalOne.id}`
            }));
    })(),
    'digital-album': (() => {
        const shortTitles = [
            "Digital Album Viewer",
            "Event Collections",
            "Milestone Covers",
            "Spread Overview",
        ];
        return digitalAlbum.content
            .filter((b): b is { type: string; src: string; alt?: string } => b.type === 'image' && Boolean(b.src))
            .map((b, idx) => ({
                id: `digital-album-${idx}`,
                title: shortTitles[idx] || digitalAlbum.title,
                category: digitalAlbum.industry,
                img: b.src,
                link: `/product/${digitalAlbum.id}`
            }));
    })(),
    'digital-invitation': (() => {
        const shortTitles = [
            "Invitation Cover",
            "Mobile Experience",
            "Event Details & Schedule",
            "Venue & Directions",
        ];
        return digitalInvitation.content
            .filter((b): b is { type: string; src: string; alt?: string } => b.type === 'image' && Boolean(b.src))
            .map((b, idx) => ({
                id: `digital-invitation-${idx}`,
                title: shortTitles[idx] || digitalInvitation.title,
                category: digitalInvitation.industry,
                img: b.src,
                link: `/product/${digitalInvitation.id}`
            }));
    })(),
};

interface CarouselProps {
    windowWidth: number;
}

const Carousel: React.FC<CarouselProps> = ({ windowWidth }) => {
    const [selectedCategory, setSelectedCategory] = useState<string>('live-projects');
    const scrollRef = useRef<HTMLDivElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [startX, setStartX] = useState(0);
    const [scrollLeft, setScrollLeft] = useState(0);
    const [hasDragged, setHasDragged] = useState(false);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);
    const marqueeTrackRef = useRef<HTMLDivElement>(null);
    const marqueeX = useMotionValue(0);
    const [isMarqueeDragging, setIsMarqueeDragging] = useState(false);
    const hasMarqueeDraggedRef = useRef(false);

    useEffect(() => {
        marqueeX.set(0);
    }, [selectedCategory, marqueeX]);

    useAnimationFrame((_, delta) => {
        if (isMarqueeDragging || !marqueeTrackRef.current) return;
        const thirdWidth = marqueeTrackRef.current.scrollWidth / 3;
        if (thirdWidth === 0) return;

        let next = marqueeX.get() - delta * 0.05;
        if (next <= -thirdWidth) next += thirdWidth;
        if (next > 0) next -= thirdWidth;
        marqueeX.set(next);
    });

    const handleMarqueePan = (_: unknown, info: { delta: { x: number }; offset: { x: number } }) => {
        if (Math.abs(info.offset.x) > 5) {
            hasMarqueeDraggedRef.current = true;
        }
        if (!marqueeTrackRef.current) return;
        const thirdWidth = marqueeTrackRef.current.scrollWidth / 3;
        if (thirdWidth === 0) return;

        let next = marqueeX.get() + info.delta.x;
        if (next <= -thirdWidth) next += thirdWidth;
        if (next > 0) next -= thirdWidth;
        marqueeX.set(next);
    };

    const updateScrollButtons = () => {
        if (!scrollRef.current) return;
        const { scrollLeft: sLeft, scrollWidth: sWidth, clientWidth: cWidth } = scrollRef.current;
        setCanScrollLeft(sLeft > 6);
        setCanScrollRight(sLeft < sWidth - cWidth - 6);
    };

    useEffect(() => {
        updateScrollButtons();
        window.addEventListener('resize', updateScrollButtons);
        return () => window.removeEventListener('resize', updateScrollButtons);
    }, [windowWidth]);

    const scrollByAmount = (offset: number) => {
        if (!scrollRef.current) return;
        scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
        setTimeout(updateScrollButtons, 350);
    };

    const handleMouseDown = (e: React.MouseEvent) => {
        if (!scrollRef.current) return;
        setIsDragging(true);
        setHasDragged(false);
        setStartX(e.pageX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || !scrollRef.current) return;
        e.preventDefault();
        const x = e.pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX) * 1.5;
        if (Math.abs(walk) > 4) {
            setHasDragged(true);
        }
        scrollRef.current.scrollLeft = scrollLeft - walk;
        updateScrollButtons();
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        updateScrollButtons();
    };

    const handleMouseLeave = () => {
        setIsDragging(false);
        updateScrollButtons();
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        if (!scrollRef.current) return;
        setIsDragging(true);
        setHasDragged(false);
        setStartX(e.touches[0].pageX - scrollRef.current.offsetLeft);
        setScrollLeft(scrollRef.current.scrollLeft);
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (!isDragging || !scrollRef.current) return;
        const x = e.touches[0].pageX - scrollRef.current.offsetLeft;
        const walk = (x - startX);
        if (Math.abs(walk) > 5) {
            setHasDragged(true);
        }
        scrollRef.current.scrollLeft = scrollLeft - walk;
        updateScrollButtons();
    };

    const handleTouchEnd = () => {
        setIsDragging(false);
        updateScrollButtons();
    };

    const handleWheel = (e: React.WheelEvent) => {
        if (!scrollRef.current) return;
        if (e.deltaX === 0) {
            scrollRef.current.scrollLeft += e.deltaY;
            updateScrollButtons();
        }
    };

    const currentItems = itemsMap[selectedCategory] || itemsMap['live-projects'];
    // Duplicate items for seamless continuous loop
    const marqueeItems = [...currentItems, ...currentItems, ...currentItems];

    return (
        <div className="w-full relative z-20 pb-2 md:pb-4 2xl:pb-6 pt-0 bg-transparent">
            {/* Top Category Select Pill Showcase: Drag to scroll on all screen sizes */}
            <div className="flex justify-center mb-6 sm:mb-8 px-4 relative z-40">
                <div className="relative max-w-full inline-flex items-center">
                    {/* Left Scroll Arrow (Desktop when overflow exists) */}
                    {canScrollLeft && (
                        <button
                            type="button"
                            onClick={() => scrollByAmount(-220)}
                            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-50 w-7 h-7 rounded-full items-center justify-center bg-white dark:bg-neutral-800 border border-slate-300 dark:border-white/10 shadow-md text-slate-700 dark:text-neutral-200 hover:text-primary dark:hover:text-primary transition-all cursor-pointer"
                            aria-label="Scroll categories left"
                        >
                            <span className="material-symbols-rounded text-base">chevron_left</span>
                        </button>
                    )}

                    <div
                        ref={scrollRef}
                        onMouseDown={handleMouseDown}
                        onMouseMove={handleMouseMove}
                        onMouseUp={handleMouseUp}
                        onMouseLeave={handleMouseLeave}
                        onTouchStart={handleTouchStart}
                        onTouchMove={handleTouchMove}
                        onTouchEnd={handleTouchEnd}
                        onWheel={handleWheel}
                        onScroll={updateScrollButtons}
                        style={{
                            WebkitOverflowScrolling: 'touch',
                            scrollbarWidth: 'none',
                            msOverflowStyle: 'none'
                        }}
                        className="inline-flex items-center gap-1 sm:gap-1.5 p-1 rounded-2xl bg-white dark:bg-neutral-900/60 border border-slate-300 dark:border-white/[0.12] shadow-sm backdrop-blur-md max-w-full overflow-x-auto no-scrollbar scrollbar-none touch-pan-x select-none cursor-grab active:cursor-grabbing"
                    >
                        {categories.map((cat) => {
                            const isActive = selectedCategory === cat.id;
                            return (
                                <button
                                    key={cat.id}
                                    onClick={(e) => {
                                        if (!hasDragged) {
                                            setSelectedCategory(cat.id);
                                            e.currentTarget.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
                                        }
                                    }}
                                    className={`group relative flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-xl text-[14px] font-semibold tracking-tight transition-all duration-200 whitespace-nowrap select-none cursor-pointer shrink-0 ${isActive
                                            ? 'text-white'
                                            : 'text-slate-600 dark:text-neutral-400 hover:text-primary dark:hover:text-white hover:bg-slate-100 dark:hover:bg-neutral-900'
                                        }`}
                                >
                                    {isActive && (
                                        <motion.div
                                            layoutId="activeCategoryPill"
                                            className="absolute inset-0 rounded-xl bg-primary shadow-xs"
                                            transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                                        />
                                    )}
                                    <span className={`material-symbols-rounded text-sm relative z-10 transition-colors ${isActive ? 'text-white' : 'text-slate-400 dark:text-neutral-500 group-hover:text-primary dark:group-hover:text-primary'
                                        }`}>
                                        {cat.icon}
                                    </span>
                                    <span className="relative z-10">{cat.label}</span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Right Scroll Arrow (Desktop when overflow exists) */}
                    {canScrollRight && (
                        <button
                            type="button"
                            onClick={() => scrollByAmount(220)}
                            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-50 w-7 h-7 rounded-full items-center justify-center bg-white dark:bg-neutral-800 border border-slate-300 dark:border-white/10 shadow-md text-slate-700 dark:text-neutral-200 hover:text-primary dark:hover:text-primary transition-all cursor-pointer"
                            aria-label="Scroll categories right"
                        >
                            <span className="material-symbols-rounded text-base">chevron_right</span>
                        </button>
                    )}
                </div>
            </div>

            {/* Marquee Track Container with Localized Fade Filters (No overlap with Category Options) */}
            <div className="relative w-full overflow-hidden">
                {/* Fade Filters - Strictly constrained to Marquee Track */}
                <div className="absolute inset-y-0 left-0 w-20 md:w-40 bg-gradient-to-r from-background-light dark:from-background-dark to-transparent z-20 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-20 md:w-40 bg-gradient-to-l from-background-light dark:from-background-dark to-transparent z-20 pointer-events-none" />

                {/* Marquee Track with Category Transition */}
                <div className="flex overflow-hidden cursor-grab active:cursor-grabbing select-none touch-pan-y">
                    <AnimatePresence mode="wait">
                        <motion.div
                            ref={marqueeTrackRef}
                            key={selectedCategory}
                            style={{ x: marqueeX }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ opacity: { duration: 0.3 } }}
                            onPanStart={() => {
                                hasMarqueeDraggedRef.current = false;
                                setIsMarqueeDragging(true);
                            }}
                            onPan={handleMarqueePan}
                            onPanEnd={() => {
                                setIsMarqueeDragging(false);
                                setTimeout(() => {
                                    hasMarqueeDraggedRef.current = false;
                                }, 50);
                            }}
                            className="flex gap-4 md:gap-6 px-4 min-w-max"
                        >
                            {marqueeItems.map((item, index) => (
                                <div key={`${item.id}-${index}`} className="flex flex-col flex-shrink-0 w-[290px] sm:w-[420px] md:w-[480px] lg:w-[520px] group">
                                    {/* Outside Upper Title Row: Bold Name centered */}
                                    <div className="flex items-center justify-center px-2 mb-2 min-w-0 text-center">
                                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-primary transition-colors truncate">
                                            {item.title}
                                        </span>
                                    </div>

                                    <Link
                                        to={item.link}
                                        draggable={false}
                                        onClick={(e) => {
                                            if (hasMarqueeDraggedRef.current) e.preventDefault();
                                        }}
                                        className="relative w-full bg-white dark:bg-neutral-950/70 rounded-2xl sm:rounded-3xl p-1.5 sm:p-2 border border-slate-200/80 dark:border-white/[0.08] hover:border-slate-300 dark:hover:border-neutral-700 shadow-sm dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-all duration-300 flex flex-col"
                                    >
                                        {/* Clean 16/9 Aspect Ratio Image Frame (Nothing overlaid on card) */}
                                        <div className="w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden relative isolate group/image border border-slate-100 dark:border-white/[0.05]">
                                            <MediaPreview
                                                src={item.img}
                                                alt={item.title}
                                                className="w-full h-full object-cover transform group-hover/image:scale-105 transition-transform duration-700 ease-out pointer-events-none"
                                            />
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default Carousel;
