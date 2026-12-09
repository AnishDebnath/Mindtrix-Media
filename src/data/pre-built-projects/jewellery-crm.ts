import { mediaUrl } from '@/utils/media';

const coverImg = mediaUrl('pre-built/jewellery-crm/cover.jpg');
const dashboardImg = mediaUrl('pre-built/jewellery-crm/dashboard.jpg');
const posBillingImg = mediaUrl('pre-built/jewellery-crm/pos-billing.jpg');
const accountsImg = mediaUrl('pre-built/jewellery-crm/finance-payroll.jpg');
const customersImg = mediaUrl('pre-built/jewellery-crm/customer-crm.jpg');
const liveRatesImg = mediaUrl('pre-built/jewellery-crm/live-rates.jpg');

export const project = {
    id: "jewellery-crm",
    title: "Jewellery CRM",
    category: "Pre-Built",
    image: coverImg,
    client: "Pre-Built Solution",
    industry: "Jewellery Retail, Wholesale & Manufacturing",
    subtitle: "A complete business operating system for jewellery retailers.",
    description:
        "Jewellery CRM is a pre-built operations platform for jewellery businesses to manage POS billing, customers, sales leads, accounts, payroll, inventory and live metal rates from one connected workspace.",
    services: [
        "Jewellery CRM Design",
        "POS & Billing Workflows",
        "Customer & Lead Management",
        "Accounts & Payroll Modules",
        "Live Gold Rate Management",
        "Dashboard & Reporting"
    ],
    buyLink: "/contact?project=jewellery-crm",
    customiseLink: "/contact?service=jewellery-crm",
    year: "2026",
    featured: true,
    featuredTag: "Pre-Built Jewellery ERP",
    seo: {
        metaTitle: "Jewellery CRM & ERP | Pre-Built Jewellery Retail & POS Software — Mindtrix Media",
        metaDescription: "Pre-built Jewellery CRM & ERP with POS billing, live gold/silver rates, customer CRM, accounts, and HR payroll in one workspace.",
        keywords: [
            "jewellery CRM software",
            "jewellery ERP system",
            "jewellery POS billing software",
            "live gold rate CRM",
            "Mindtrix Media"
        ]
    },

    content: [
        {
            type: "text",
            body:
                "Jewellery CRM is a pre-built jewellery ERP and retail management software for jewellers, wholesalers, and manufacturers—combining POS billing, customer CRM, accounts, payroll, and live gold rate management in one workspace."
        },
        {
            type: "image",
            src: coverImg,
            alt: "Jewellery CRM overview showing the premium business management interface."
        },
        {
            type: "results",
            title: "All-in-One Jewellery Retail & ERP Dashboard",
            body:
                "Designed for jewellery store operations, the Jewellery CRM dashboard tracks daily sales, cash flow, gold inventory, customer enquiries, and financial performance in one unified ERP platform."
        },
        {
            type: "image",
            src: dashboardImg,
            alt: "Jewellery CRM dashboard with total sales, cash in hand, stock, leads, financial chart and recent transactions."
        },
        {
            type: "text",
            body:
                "The jewellery ERP dashboard converts showroom activity into real-time insights—displaying total sales, cash in hand, gold stock, active leads, income-versus-expense charts, recent transactions, and low-stock alerts."
        },
        {
            type: "image",
            src: posBillingImg,
            alt: "Jewellery CRM point-of-sale screen with product catalogue, customer selection, cart and payment controls."
        },
        {
            type: "results",
            title: "Fast Jewellery POS Billing & GST Invoicing",
            body:
                "The jewellery POS billing software supports barcode search, product catalogue browsing, customer selection, discounts, GST calculation, multi-mode payments, and print-ready invoices for showroom checkout."
        },
        {
            type: "image",
            src: customersImg,
            alt: "Jewellery CRM customer records and lead management workspace."
        },
        {
            type: "text",
            body:
                "Jewellery customer CRM stores purchase history, contact records, lifetime value, and VIP client profiles while helping sales teams track and convert jewellery leads faster."
        },
        {
            type: "image",
            src: accountsImg,
            alt: "Jewellery CRM accounts, ledger, income, expense and payroll workspace."
        },
        {
            type: "results",
            title: "Jewellery Accounting, Ledger & HR Payroll Software",
            body:
                "Built-in jewellery accounting, ledger entries, income and expense tracking, cash flow, staff management, and HR payroll keep showroom finance and operations under full control."
        },
        {
            type: "image",
            src: liveRatesImg,
            alt: "Jewellery CRM system settings with live gold and silver rate controls."
        },
        {
            type: "text",
            body:
                "Live gold and silver rate integration keeps jewellery pricing, inventory valuation, and POS billing aligned with real-time bullion market rates, backed by role-based store permissions."
        },
        {
            type: "results",
            title: "Scalable Pre-Built Jewellery CRM & ERP Solution",
            body:
                "Jewellery CRM gives retail jewellers and wholesalers a ready-to-launch digital foundation that adapts to any showroom size, billing workflow, and business expansion plan."
        }
    ]
};
