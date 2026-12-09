import { mediaUrl } from '@/utils/media';

const logoImg = mediaUrl('brand logo/gaurlink.png');
const coverDemoVideo = mediaUrl('clients/gaurlink/cover-demo.mp4');
const coverImg = mediaUrl('clients/gaurlink/cover.jpg');
const homeImg = mediaUrl('clients/gaurlink/homepage.jpg');
const trustImg = mediaUrl('clients/gaurlink/manufacturing-credentials.jpg');
const catalogueImg = mediaUrl('clients/gaurlink/product-catalogue.jpg');
const productDetailImg = mediaUrl('clients/gaurlink/product-specifications.jpg');
const orderingImg = mediaUrl('clients/gaurlink/factory-direct-ordering-journey.jpg');
const logisticsImg = mediaUrl('clients/gaurlink/US-freight-coverage.jpg');
const mobileImg = mediaUrl('clients/gaurlink/wholesale-mobile-experience.jpg');

export const gaurLink = {
    id: "gaurlink",
    title: "Fence Hardware Website & B2C Catalogue",
    category: "Customized",
    image: coverDemoVideo,
    logo: logoImg,
    client: "GaurLink",
    industry: "Fence Hardware Manufacturing & B2C Supply",
    subtitle: "A digital platform for factory-direct fence fittings, custom hardware, and nationwide US delivery.",
    description:
        "GaurLink needed a confident B2C website that makes factory capability, product range, quality standards, and wholesale ordering easy to understand. The result positions the business as a direct manufacturer of pressed steel, malleable iron, aluminum, and custom OEM fence hardware for supply yards, distributors, contractors, and perimeter-security projects across the United States.",
    services: [
        "Website Strategy",
        "UI/UX Design",
        "B2C Website Development",
        "Product Catalogue Design",
        "RFQ Lead Generation",
        "Technical Content Architecture",
        "Responsive Web Design",
        "SEO-Ready Information Structure"
    ],
    liveLink: "https://www.gaurlink.com/",
    liveLabel: "View Live",
    buyLink: "/contact?project=gaurlink",
    customiseLink: "/contact?service=b2b-website-development",
    year: "2026",
    featured: true,
    featuredTag: "Industrial B2B Website",
    seo: {
        metaTitle: "GaurLink | Wholesale Fence Hardware B2B Website & Catalogue — Mindtrix Media",
        metaDescription: "Wholesale-first B2B website for GaurLink featuring factory-direct fence fittings, technical specifications, US duty-paid freight coverage, and RFQ lead generation.",
        keywords: [
            "GaurLink",
            "wholesale fence hardware website",
            "B2B fence fittings catalogue",
            "factory-direct US fence hardware",
            "industrial B2B website design",
            "Mindtrix Media"
        ]
    },

    content: [
        {
            type: "text",
            body:
                "GaurLink is a wholesale fence hardware B2B website built to showcase factory-direct pricing, pressed steel and malleable iron manufacturing, ASTM-grade quality, and duty-paid US freight delivery."
        },
        {
            type: "image",
            src: coverImg,
            alt: "GaurLink wholesale fence hardware B2B website cover."
        },
        {
            type: "text",
            body:
                "The wholesale fence fittings homepage guides US supply yards and commercial fence contractors directly to manufacturing capabilities, product categories, pricing enquiries, and warehouse freight coverage."
        },
        {
            type: "image",
            src: homeImg,
            alt: "GaurLink wholesale fence fittings manufacturing homepage design"
        },
        {
            type: "image",
            src: trustImg,
            alt: "GaurLink manufacturing capability and quality credentials section"
        },
        {
            type: "text",
            body:
                "Industrial trust signals highlight 55+ years of fence hardware manufacturing, 150M+ units produced, ISO 9001:2015 quality assurance, ASTM compliance, custom OEM tooling, and duty-paid US shipping."
        },
        {
            type: "image",
            src: catalogueImg,
            alt: "GaurLink fence fittings and hardware product catalogue"
        },
        {
            type: "text",
            body:
                "The B2B fence hardware catalogue organizes barbed arms, gate rollers, brace bands, box hinges, clamps, post caps, rail ends, and fasteners into scannable wholesale product families."
        },
        {
            type: "image",
            src: productDetailImg,
            alt: "GaurLink industrial product specifications and wholesale hardware detail"
        },
        {
            type: "text",
            body:
                "Technical product pages provide material specs, size options, and wholesale application details so fence distributors and contractors can submit part numbers, container quantities, or OEM drawings via RFQ."
        },
        {
            type: "image",
            src: orderingImg,
            alt: "GaurLink factory-direct ordering process interface"
        },
        {
            type: "text",
            body:
                "A four-step factory-direct ordering workflow simplifies wholesale procurement: submit fence hardware requirements, get a direct factory quote, pass ISO quality control, and receive duty-paid warehouse delivery."
        },
        {
            type: "image",
            src: logisticsImg,
            alt: "GaurLink US distribution and duty-paid freight coverage"
        },
        {
            type: "text",
            body:
                "Nationwide US freight coverage highlights pallet and container-volume wholesale fence hardware delivery directly to customer supply yards and warehouses."
        },
        {
            type: "results",
            title: "Built to Turn Technical Interest Into Qualified Wholesale Enquiries",
            body:
                "The final website combines industrial authority with an easy quote journey. It gives commercial buyers the confidence to assess product fit, validate manufacturing capability, and begin a direct factory conversation without unnecessary friction."
        },
        {
            type: "image",
            src: mobileImg,
            alt: "GaurLink wholesale mobile experience"
        }
    ]
};
