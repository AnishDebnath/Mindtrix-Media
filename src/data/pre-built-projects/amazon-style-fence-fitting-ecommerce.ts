import { mediaUrl } from '@/utils/media';

const coverImg = mediaUrl('pre-built/amazon-style-fence-fitting-ecommerce/cover.jpg');
const homepageImg = mediaUrl('pre-built/amazon-style-fence-fitting-ecommerce/homepage.jpg');
const categoryImg = mediaUrl('pre-built/amazon-style-fence-fitting-ecommerce/category-discovery.jpg');
const productDetailImg = mediaUrl('pre-built/amazon-style-fence-fitting-ecommerce/product-page.jpg');
const cartImg = mediaUrl('pre-built/amazon-style-fence-fitting-ecommerce/cart.jpg');

export const project = {
  id: "us-industrial-hardware-store",
  title: "US Industrial Hardware Store",
  category: "Pre-Built",
  image: coverImg,
  client: "Pre-Built Solution",
  industry: "Industrial Hardware, B2C E-Commerce & Export",
  subtitle: "A US-market commerce platform for industrial fittings and project-scale purchasing.",
  description:
    "US Industrial Hardware Store is a pre-built e-commerce experience for suppliers of fence fittings, gate hardware, metal accessories and technical construction components. Designed for both trade buyers and high-volume procurement teams, it combines fast product discovery, business pricing, volume discounts, technical specifications and a streamlined cart journey.",
  services: [
    "B2C E-Commerce Design",
    "US Market Storefront UX",
    "Industrial Product Catalogue",
    "Technical Product Detail Pages",
    "Business & Bulk Pricing",
    "Shopping Cart & Checkout UX",
    "Wholesale Quote Workflows",
    "Responsive Web Development"
  ],
  buyLink: "/contact?project=us-industrial-hardware-store",
  customiseLink: "/contact?service=us-industrial-hardware-store",
  year: "2026",
  featured: true,
  featuredTag: "Pre-Built Industrial Store",
  seo: {
    metaTitle: "US Industrial Hardware Store | Pre-Built B2C E-Commerce Platform — Mindtrix Media",
    metaDescription: "Launch a US-market industrial hardware & fence fittings B2C e-commerce store with bulk pricing, technical specs, and fast checkout.",
    keywords: [
      "US industrial hardware e-commerce",
      "fence fittings online store",
      "pre-built B2C e-commerce platform",
      "industrial hardware storefront",
      "bulk hardware e-commerce website",
      "Mindtrix Media"
    ]
  },

  content: [
    {
      type: "text",
      body:
        "US Industrial Hardware Store is a pre-built B2C e-commerce website for fence fittings, gate hardware, and industrial metal components. Designed for US hardware distributors and contractors, it pairs a high-conversion online storefront with clear technical specifications and bulk pricing."
    },
    {
      type: "image",
      src: homepageImg,
      alt: "US industrial hardware store homepage with product categories, best sellers and bulk-order support."
    },
    {
      type: "results",
      title: "High-Conversion Storefront for Industrial Hardware Buyers",
      body:
        "The industrial hardware e-commerce homepage combines search-led navigation, best-selling fence fittings, new arrivals, and direct calls to action for bulk hardware orders and technical specifications."
    },
    {
      type: "image",
      src: categoryImg,
      alt: "Industrial hardware category page with product filters, ratings, pricing and quantity controls."
    },
    {
      type: "text",
      body:
        "Industrial hardware category pages simplify large inventory browsing with department navigation, material filters, customer ratings, bulk-price indicators, live stock status, and quick add-to-cart controls."
    },
    {
      type: "image",
      src: productDetailImg,
      alt: "Industrial hardware product page with technical specifications, retail pricing and volume discounts."
    },
    {
      type: "results",
      title: "Technical Specifications & Volume Pricing in One View",
      body:
        "Each fence fitting product page presents product imagery, stock availability, volume discount tiers, engineering specifications, material and finish details, industry standards, and instant add-to-cart actions."
    },
    {
      type: "image",
      src: cartImg,
      alt: "Shopping cart for industrial components with item quantities, availability and checkout summary."
    },
    {
      type: "text",
      body:
        "The B2C hardware shopping cart keeps multi-item industrial orders organized with quantity controls, item-level pricing, stock confirmation, free-shipping thresholds, and a fast online checkout."
    },
    {
      type: "results",
      title: "Built for US Hardware Retail & Bulk Growth",
      body:
        "Volume pricing, bulk-order visibility, and wholesale quote pathways are built into the e-commerce store, helping US fence hardware suppliers convert contractors, distributors, and retail buyers."
    }
  ]
};
