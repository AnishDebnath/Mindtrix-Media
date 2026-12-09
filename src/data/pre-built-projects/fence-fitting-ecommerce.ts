import { mediaUrl } from '@/utils/media';

const coverImg = mediaUrl('pre-built/fence-fitting-ecommerce/cover.jpg');
const homeImg = mediaUrl('pre-built/fence-fitting-ecommerce/homepage.jpg');
const categoryImg = mediaUrl('pre-built/fence-fitting-ecommerce/product-discovery.jpg');
const cartImg = mediaUrl('pre-built/fence-fitting-ecommerce/cart.jpg');
const bulkQuoteImg = mediaUrl('pre-built/fence-fitting-ecommerce/wholesale.jpg');
const contactImg = mediaUrl('pre-built/fence-fitting-ecommerce/support-manufacturing.jpg');

export const project = {
    id: "fence-fittings-ecommerce",
    title: "Fence Fittings E-Commerce",
    category: "Pre-Built",
    image: coverImg,
    client: "Pre-Built Solution",
    industry: "Industrial Manufacturing, Wholesale & Export",
    subtitle: "A B2C commerce platform for industrial fittings, bulk buying and global supply.",
    description:
        "Industrial Hardware E-Commerce is a pre-built B2C digital commerce experience for manufacturers, exporters and distributors of fence fittings, gate hardware, construction components and engineered metal products. It combines high-volume catalogue browsing, technical product details, wholesale pricing, bulk-quote workflows and export support in one conversion-focused platform.",
    services: [
        "B2C E-Commerce Design",
        "Industrial Product Catalogue",
        "Product Detail Experience",
        "Wholesale & Bulk Quote Workflows",
        "Cart & Checkout UX",
        "Export Logistics Content",
        "Responsive Web Development",
        "Conversion-Focused UI Design"
    ],
    buyLink: "/contact?project=fence-fittings-ecommerce",
    customiseLink: "/contact?service=fence-fittings-ecommerce",
    year: "2026",
    featured: true,
    featuredTag: "Pre-Built B2C E-Commerce",
    seo: {
        metaTitle: "Fence Fittings E-Commerce | Pre-Built B2C Online Store — Mindtrix Media",
        metaDescription: "Pre-built B2C e-commerce platform for fence fittings, gate hardware, and industrial components with bulk pricing and export support.",
        keywords: [
            "fence fittings e-commerce",
            "B2C hardware online store",
            "gate hardware e-commerce website",
            "pre-built industrial e-commerce",
            "Mindtrix Media"
        ]
    },

    content: [
        {
            type: "text",
            body:
                "Fence Fittings E-Commerce is a pre-built B2C e-commerce platform for hardware suppliers, contractors, and international buyers. It combines fast online shopping with bulk pricing, technical specifications, and global export logistics."
        },
        {
            type: "image",
            src: homeImg,
            alt: "Industrial hardware e-commerce homepage with bulk purchasing, catalogue and global logistics content."
        },
        {
            type: "results",
            title: "Built to Scale Industrial Hardware E-Commerce",
            body:
                "The B2C e-commerce homepage highlights a manufacturer-direct fence fittings catalogue, bulk purchasing options, export readiness, and quality standards to convert visitors into buyers."
        },
        {
            type: "image",
            src: categoryImg,
            alt: "Industrial product category page with filters, product cards, pricing and add-to-cart controls."
        },
        {
            type: "text",
            body:
                "Product category pages organize fence fittings and gate hardware with department filters, material specs, customer ratings, volume pricing, and instant add-to-cart controls."
        },
        {
            type: "results",
            title: "Technical Specifications That Drive Hardware Sales",
            body:
                "Each fence fitting product page displays high-res imagery, bulk savings, live stock status, engineering specifications, material details, compliance standards, and direct checkout actions."
        },
        {
            type: "image",
            src: cartImg,
            alt: "B2C shopping cart showing multiple industrial components, quantities, pricing and checkout summary."
        },
        {
            type: "text",
            body:
                "The B2C hardware shopping cart keeps multi-item industrial orders clear with quantity controls, stock availability, shipping thresholds, and a streamlined online checkout."
        },
        {
            type: "image",
            src: bulkQuoteImg,
            alt: "Wholesale quote form for industrial components and container-load requirements."
        },
        {
            type: "results",
            title: "Bulk Quote & Export Logistics Workflows",
            body:
                "Dedicated bulk quote forms and export logistics guidance capture container-load requirements, port details, and shipping documentation for high-volume hardware buyers."
        },
        {
            type: "text",
            body:
                "Export logistics content gives international buyers clear container guidance, port connections, transit estimates, and cargo-support documentation."
        },
        {
            type: "image",
            src: contactImg,
            alt: "Global industrial support page with callback form, export support contacts and project FAQ."
        },
        {
            type: "results",
            title: "Designed for Global Hardware Support & Enquiries",
            body:
                "A dedicated B2C support hub connects project enquiries, callback requests, specialist departments, and FAQs for fast commercial and logistics assistance."
        }
    ]
};
