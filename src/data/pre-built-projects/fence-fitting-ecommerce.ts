import coverImg from "@/assets/pre-built/fence-fitting-ecommerce/cover.png";
import homeImg from "@/assets/pre-built/fence-fitting-ecommerce/homepage.png";
import categoryImg from "@/assets/pre-built/fence-fitting-ecommerce/product-discovery.png";
import cartImg from "@/assets/pre-built/fence-fitting-ecommerce/cart.png";
import bulkQuoteImg from "@/assets/pre-built/fence-fitting-ecommerce/wholesale.png";
import contactImg from "@/assets/pre-built/fence-fitting-ecommerce/support-manufacturing.png";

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

    content: [
        {
            type: "text",
            body:
                "Industrial Hardware E-Commerce is designed for businesses that sell technical products to contractors, distributors, procurement teams and international buyers. It combines the speed of modern online shopping with the detailed information, bulk-pricing logic and export support expected in a B2C buying journey."
        },
        {
            type: "image",
            src: homeImg,
            alt: "Industrial hardware e-commerce homepage with bulk purchasing, catalogue and global logistics content."
        },
        {
            type: "results",
            title: "Built to Scale Industrial Distribution",
            body:
                "The homepage makes the commercial proposition immediately clear: a manufacturer-direct product catalogue, bulk purchasing pathways, global export capability and confidence-building standards information. High-impact visual storytelling guides buyers from discovery to enquiry."
        },
        {
            type: "image",
            src: categoryImg,
            alt: "Industrial product category page with filters, product cards, pricing and add-to-cart controls."
        },
        {
            type: "text",
            body:
                "Category pages make large product ranges easy to navigate. Buyers can explore departments, filter products by material and review quality, compare ratings, see quantity-sensitive pricing and add products directly to their cart."
        },
        {
            type: "results",
            title: "Technical Details That Help Buyers Decide",
            body:
                "The product page is structured around practical procurement information: images, pricing, bulk savings, stock status, quantity controls, engineering specifications, material information, compliance references, product feedback and wholesale call-to-actions."
        },
        {
            type: "image",
            src: cartImg,
            alt: "B2C shopping cart showing multiple industrial components, quantities, pricing and checkout summary."
        },
        {
            type: "text",
            body:
                "The cart experience keeps multi-item industrial orders organised while highlighting product availability, quantity management, shipping qualification and business-account options. It supports a frictionless transition from catalogue browsing to checkout."
        },
        {
            type: "image",
            src: bulkQuoteImg,
            alt: "Wholesale quote form for industrial components and container-load requirements."
        },
        {
            type: "results",
            title: "Wholesale Workflows for Larger Orders",
            body:
                "Bulk purchasing is built into the customer journey rather than treated as an afterthought. Dedicated quote forms capture company information, product requirements and project details, making it easier for sales teams to respond to container-load and high-volume enquiries."
        },
        {
            type: "text",
            body:
                "Export logistics content gives international buyers the information needed to plan confidently. Container guidance, port connections, estimated transit information, shipping documentation and cargo-support content turn complex logistics into a clear service advantage."
        },
        {
            type: "image",
            src: contactImg,
            alt: "Global industrial support page with callback form, export support contacts and project FAQ."
        },
        {
            type: "results",
            title: "Designed for Global B2C Conversations",
            body:
                "A dedicated support experience brings together project enquiries, callback requests, specialist departments, FAQs and working hours. It gives distributors and project buyers a direct path to technical, commercial and logistics assistance."
        }
    ]
};
