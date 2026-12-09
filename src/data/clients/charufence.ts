import { mediaUrl } from '@/utils/media';

const logoImg = mediaUrl('brand logo/charu-enterprises.png');
const coverDemoVideo = mediaUrl('clients/charufence/cover-demo.mp4');
const coverImg = mediaUrl('clients/charufence/cover.jpg');
const homeImg = mediaUrl('clients/charufence/homepage.jpg');
const catalogueImg = mediaUrl('clients/charufence/product-catalogue.jpg');
const productDetailImg = mediaUrl('clients/charufence/product-detail.jpg');
const grid1Img = mediaUrl('clients/charufence/applications.jpg');
const grid2Img = mediaUrl('clients/charufence/manufacturing-quality.jpg');
const shippingProcessImg = mediaUrl('clients/charufence/shipping-process.jpg');
const contactQuoteImg = mediaUrl('clients/charufence/contact-quote.jpg');

export const charuFence = {
    id: "charufence",
    title: "Industrial Fence Fittings Website & Product Catalogue",
    category: "Customized",
    image: coverDemoVideo,
    logo: logoImg,
    client: "Charu Enterprises",
    industry: "Industrial Manufacturing & Global Export",
    subtitle: "A custom B2B manufacturing website for an Indian fence-fittings exporter, built to showcase products, technical specifications, global delivery, and quotation requests.",
    description: "Mindtrix Media designed and developed a custom industrial website for Charu Enterprises, a manufacturer and global exporter of pressed steel, malleable iron, and aluminium fence fittings. The platform combines a searchable product catalogue, technical product pages, application-led content, quality credentials, global-shipping information, and a direct quotation flow for international B2B buyers.",
    services: [
        "B2B Website Design",
        "Industrial UI/UX Design",
        "Product Catalogue Development",
        "Technical Product Page Design",
        "Quotation & Lead Generation Flow",
        "Responsive Web Development",
        "SEO Content Architecture"
    ],
    liveLink: "https://www.charufence.com/",
    liveLabel: "View Live",
    buyLink: "/contact?project=industrial-manufacturer-website",
    customiseLink: "/contact?service=web-development",
    year: "2026",
    featured: true,
    featuredTag: "Featured",
    seo: {
        metaTitle: "Charu Enterprises | Industrial Fence Fittings B2B Website & Catalogue — Mindtrix Media",
        metaDescription: "Custom B2B industrial manufacturing website for Charu Enterprises featuring a searchable fence fittings catalogue, technical specs, global export, and RFQ flow.",
        keywords: [
            "Charu Enterprises",
            "CharuFence",
            "industrial fence fittings website",
            "B2B manufacturing website design",
            "fence hardware product catalogue",
            "Mindtrix Media"
        ]
    },
    content: [
        {
            type: "text",
            body: "Charu Enterprises is an Indian fence fittings manufacturer and global exporter since 1969, producing pressed steel, malleable iron, and aluminium chain-link fence hardware showcased on a custom B2B industrial website."
        },
        {
            type: "image",
            src: coverImg,
            alt: "Charu Enterprises B2B fence fittings manufacturer website cover."
        },
        {
            type: "text",
            title: "The Challenge",
            body: "Global fence hardware buyers need instant access to product categories, size specifications, ISO quality standards, OEM manufacturing capability, and B2B quotation workflows across a complex industrial catalogue."
        },
        {
            type: "image",
            src: homeImg,
            alt: "Charu Enterprises industrial fence fittings website homepage"
        },
        {
            type: "image",
            src: catalogueImg,
            alt: "Charu Enterprises industrial fence fittings product catalogue"
        },
        {
            type: "text",
            title: "Our Approach",
            body: "We structured the B2B manufacturing website around procurement workflows—highlighting factory legacy, export readiness, material specs, category filtering, technical product pages, shipping details, and direct RFQ forms."
        },
        {
            type: "text",
            title: "Product Catalogue & Technical Information",
            body: "The searchable fence fittings catalogue covers arms, brace bands, clamps, hinges, post caps, gate hardware, track systems, and fasteners—each with item codes, sizes, pallet quantities, and RFQ actions."
        },
        {
            type: "image",
            src: productDetailImg,
            alt: "Fence fitting technical product detail and quotation page"
        },
        {
            type: "text",
            title: "The Solution",
            body: "Mindtrix Media built a responsive B2B industrial website combining product discovery, factory capability, global ocean shipping, ISO 9001:2015 credentials, application galleries, and export quotation forms."
        },
        {
            type: "image",
            src: grid1Img,
            alt: "Industrial fencing applications showcase"
        },
        {
            type: "text",
            title: "Global Shipping & Quality Positioning",
            body: "Dedicated export and quality sections detail palletization, container loading, customs prep, ISO 9001:2015 certification, ASTM A153 galvanizing, and batch traceability for international buyers."
        },
        {
            type: "image",
            src: grid2Img,
            alt: "Charu Enterprises manufacturing quality and certifications"
        },
        {
            type: "image",
            src: shippingProcessImg,
            alt: "Global ocean shipping and container loading process"
        },
        {
            type: "text",
            title: "Key Features",
            body: "The platform includes a product-catalogue system, category-based product filters, detailed technical product pages, size and packaging matrices, related-product discovery, custom fabrication messaging, industrial application galleries, shipping-process content, quality credentials, distributor reviews, FAQs, direct-call options, India and USA contact information, and a B2B quotation form for product requirements, quantities, ports, and shipping notes."
        },
        {
            type: "image",
            src: contactQuoteImg,
            alt: "B2B quotation and contact enquiry form"
        },
        {
            type: "text",
            title: "Frequently Asked Questions",
            body: "What type of website did Mindtrix Media build for Charu Enterprises? We created a custom B2B industrial manufacturing website with a product catalogue, technical product pages, applications, export information, and quote requests. Who is the website designed for? The website is designed for distributors, contractors, procurement teams, fence manufacturers, and international importers. Can buyers request custom products? Yes. The website communicates the company’s capability to manufacture products from drawings, samples, and specifications. What information is available on a product page? Buyers can review product categories, size options, item codes, packaging information, pallet quantities, related products, and quotation options. Does the website support export enquiries? Yes. The enquiry flow is structured for container orders, global shipping requirements, custom fabrication, ports, quantities, and buyer notes."
        },
        {
            type: "results",
            title: "Project Outcome",
            body: "Charu Enterprises now has a structured export-facing website that communicates its manufacturing history, technical product range, quality standards, global delivery process, and direct-factory pricing approach. The website gives B2B buyers a clearer way to discover the right fence hardware, evaluate supplier capability, and submit a more informed quotation request."
        }
    ]
};
