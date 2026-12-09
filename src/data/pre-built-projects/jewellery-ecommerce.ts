import { mediaUrl } from '@/utils/media';

const coverImg = mediaUrl('pre-built/jewellery-ecommerce/cover.jpg');
const homeImg = mediaUrl('pre-built/jewellery-ecommerce/homepage.jpg');
const collectionImg = mediaUrl('pre-built/jewellery-ecommerce/collection-product.jpg');
const productImg = mediaUrl('pre-built/jewellery-ecommerce/product-detail.jpg');
const savedImg = mediaUrl('pre-built/jewellery-ecommerce/wishlist.jpg');
const accountImg = mediaUrl('pre-built/jewellery-ecommerce/login.jpg');
const ecosystemImg = mediaUrl('pre-built/jewellery-ecommerce/complete-ecosystem.jpg');

export const JewelleryEcommerce = {
    id: "jewellery-ecommerce",
    title: "Jewellery E-commerce",
    category: "Custom",
    image: coverImg,
    client: "Pre-Built Solution",
    industry: "Luxury Jewellery & E-commerce",
    subtitle:
        "A high-conversion digital storefront that brings fine-jewellery discovery, product confidence, saved pieces, and premium shopping journeys into one experience.",
    description:
        "This luxury jewellery e-commerce platform was designed to make online browsing feel as considered as an in-store appointment. It combines collection-led discovery, rich product detail, filtering, saved items, shopping bag functionality, and account access in a refined visual system built for premium jewellery retail.",
    services: [
        "E-commerce Strategy",
        "Luxury UI/UX Design",
        "Product Discovery Experience",
        "Product Detail Page Design",
        "Wishlist & Shopping Bag Flows",
        "Account Experience Design",
        "Responsive Web Development",
        "Conversion-Focused User Journeys"
    ],
    liveLink: "#",
    liveLabel: "View Project",
    buyLink: "/contact?project=luxury-jewellery-ecommerce",
    customiseLink: "/contact?service=jewellery-ecommerce-development",
    year: "2026",
    featured: true,
    featuredTag: "Luxury E-commerce",
    seo: {
        metaTitle: "Jewellery E-Commerce | Pre-Built Luxury Jewellery Online Store — Mindtrix Media",
        metaDescription: "Pre-built luxury jewellery e-commerce storefront with collection filtering, product detail pages, wishlist, and customer account flows.",
        keywords: [
            "jewellery e-commerce website",
            "luxury jewellery online store",
            "pre-built jewellery storefront",
            "fine jewellery e-commerce design",
            "Mindtrix Media"
        ]
    },

    content: [
        {
            type: "text",
            body:
                "Jewellery E-Commerce is a pre-built luxury jewellery online store designed with editorial typography, collection storytelling, and high-conversion product discovery."
        },
        {
            type: "image",
            src: homeImg,
            alt: "Luxury jewellery e-commerce homepage experience"
        },
        {
            type: "text",
            body:
                "The luxury jewellery e-commerce homepage welcomes shoppers with a campaign-led hero, seasonal offers, signature collections, new arrivals, and occasion-based jewellery discovery."
        },
        {
            type: "image",
            src: collectionImg,
            alt: "Luxury jewellery collection browsing and filters"
        },
        {
            type: "text",
            body:
                "Jewellery collection filtering lets buyers browse by category, metal purity, gemstone style, price range, and gifting occasion within an editorial online storefront."
        },
        {
            type: "image",
            src: productImg,
            alt: "Luxury jewellery product detail experience"
        },
        {
            type: "text",
            body:
                "Fine jewellery product detail pages showcase high-resolution photography, metal specifications, sizing details, wishlist saving, and seamless add-to-bag checkout actions."
        },
        {
            type: "image",
            src: savedImg,
            alt: "Saved jewellery and wishlist experience"
        },
        {
            type: "text",
            body:
                "The jewellery wishlist experience lets shoppers save favorite designs, compare fine jewellery pieces, and move items directly into the shopping bag."
        },
        {
            type: "text",
            body:
                "The luxury shopping bag provides a clean checkout summary with item quantities, order totals, insured delivery details, and fast online purchase flow."
        },
        {
            type: "image",
            src: accountImg,
            alt: "Jewellery customer login and account access interface"
        },
        {
            type: "text",
            body:
                "Customer login, registration, and order-history access follow the same luxury jewellery UI/UX system for repeat online shopping."
        },
        {
            type: "image",
            src: ecosystemImg,
            alt: "Complete jewellery e-commerce ecosystem"
        },
        {
            type: "results",
            title: "Pre-Built Luxury Jewellery E-Commerce Storefront",
            body:
                "Jewellery E-Commerce transforms a large fine-jewellery inventory into a high-converting online store built for product discovery, trust, and luxury retail sales."
        }
    ]
};


