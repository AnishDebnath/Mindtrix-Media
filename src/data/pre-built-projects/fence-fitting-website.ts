import { mediaUrl } from '@/utils/media';

const coverImg = mediaUrl('pre-built/fence-fitting-website/cover.jpg');
const homepageImg = mediaUrl('pre-built/fence-fitting-website/homepage.jpg');
const productsImg = mediaUrl('pre-built/fence-fitting-website/product-catalogue.jpg');
const productDetailImg = mediaUrl('pre-built/fence-fitting-website/product-detail.jpg');
const aboutImg = mediaUrl('pre-built/fence-fitting-website/brand-story.jpg');

export const project = {
    id: "fence-fittings-website",
    title: "Fence Fittings Website",
    category: "Pre-Built",
    image: coverImg,
    client: "Pre-Built Solution",
    industry: "Industrial Manufacturing & Export",
    subtitle: "A conversion-focused digital catalogue for fence fittings manufacturers.",
    description:
        "Fence Fittings Website is a pre-built industrial website created for manufacturers and exporters of fencing hardware, gate components, clamps, hinges, fittings and engineered metal products. It combines a strong manufacturing story with a structured product catalogue and export-ready enquiry flow.",
    services: [
        "Industrial Website Design",
        "Product Catalogue Experience",
        "Product Detail Pages",
        "B2B Enquiry Workflows",
        "Manufacturing Storytelling",
        "Responsive Web Development",
        "SEO-Ready Information Architecture",
        "Conversion-Focused UI Design"
    ],
    buyLink: "/contact?project=fence-fittings-website",
    customiseLink: "/contact?service=fence-fittings-development",
    year: "2026",
    featured: true,
    featuredTag: "Pre-Built Industrial Website",
    seo: {
        metaTitle: "Fence Fittings Website | Pre-Built Industrial Catalogue & B2B Site — Mindtrix Media",
        metaDescription: "Pre-built industrial manufacturer website for fence fittings and hardware with structured product catalogue and B2B enquiry flow.",
        keywords: [
            "fence fittings website",
            "industrial manufacturer website",
            "B2B hardware catalogue website",
            "pre-built industrial web design",
            "Mindtrix Media"
        ]
    },

    content: [
        {
            type: "text",
            body:
                "Fence Fittings Website is a pre-built industrial manufacturer website built to showcase fencing hardware, gate components, and export-ready B2B enquiry workflows."
        },
        {
            type: "image",
            src: homepageImg,
            alt: "Industrial fence fittings website homepage with manufacturing overview and product range."
        },
        {
            type: "results",
            title: "Manufacturing Capability, Clearly Communicated",
            body:
                "The homepage positions the business around quality, product expertise and export readiness. Manufacturing capability highlights, certification indicators and a focused product introduction help buyers quickly understand the value behind the product range."
        },
        {
            type: "image",
            src: productsImg,
            alt: "Fence fittings product catalogue with product categories and extensive component grid."
        },
        {
            type: "text",
            body:
                "A dedicated catalogue organises fence fittings into easy-to-browse product groups. Buyers can move from broad categories to individual components while reviewing a large range of arms, hinges, caps, clamps, tension products, gate hardware and accessories."
        },
        {
            type: "image",
            src: productDetailImg,
            alt: "Detailed fence fitting product page with product specifications, packaging details and related products."
        },
        {
            type: "results",
            title: "Built for Technical Product Discovery",
            body:
                "Every product detail page gives procurement teams the information they need to evaluate an item: product identification, category, available sizes, pack quantities, pallet specifications, quality features and related component recommendations."
        },
        {
            type: "image",
            src: aboutImg,
            alt: "About page featuring manufacturing facility, quality standards, leadership and certification content."
        },
        {
            type: "text",
            body:
                "The company profile experience gives industrial buyers a clear view of manufacturing processes, facility standards, certifications, leadership and quality assurance. Factory imagery and structured credibility content reinforce the brand's operational depth."
        },
        {
            type: "results",
            title: "Designed to Turn Interest into Enquiries",
            body:
                "The contact experience is tailored for B2B sales. Global contact details, operational information and a structured enquiry form make it simple for distributors, project teams and procurement professionals to submit a requirement."
        },
        {
            type: "results",
            title: "Ready for Industrial Brands Worldwide",
            body:
                "This pre-built website provides a flexible foundation for fence fitting manufacturers, metal component suppliers and industrial exporters. It can be customised with a business's own identity, product data, technical documents and market-specific contact pathways."
        }
    ]
};
