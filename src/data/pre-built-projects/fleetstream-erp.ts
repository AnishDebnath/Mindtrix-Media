import { mediaUrl } from '@/utils/media';

const coverImg = mediaUrl('pre-built/fleetstream-erp/cover.jpg');
const dashboardImg = mediaUrl('pre-built/fleetstream-erp/dashboard.jpg');
const fleetImg = mediaUrl('pre-built/fleetstream-erp/ecosystem.jpg');
const clientVendorImg = mediaUrl('pre-built/fleetstream-erp/driver-client-vendor.jpg');
const expensesImg = mediaUrl('pre-built/fleetstream-erp/expenses-financial-control.jpg');
const auditImg = mediaUrl('pre-built/fleetstream-erp/audit-analytics.jpg');
const settingsImg = mediaUrl('pre-built/fleetstream-erp/system-settings.jpg');

export const fleetStreamERP = {
    id: "fleetstream-erp",
    title: "FleetStream ERP",
    category: "Custom",
    image: coverImg,
    client: "Pre-Built Solution",
    industry: "Fleet Operations & Transport Management",
    subtitle:
        "A unified ERP platform for managing fleet assets, drivers, trips, expenses, vendors, finance, reporting, and operational compliance.",
    description:
        "FleetStream was designed as a central operations hub for transport and fleet businesses. It brings vehicle availability, driver administration, dispatch, vendor oversight, fuel and maintenance tracking, accounting, compliance, and reporting into one structured management experience.",
    services: [
        "ERP Product Strategy",
        "SaaS UI/UX Design",
        "Operations Dashboard Design",
        "Fleet Management Workflows",
        "Finance & Ledger Experience",
        "Audit & Reporting Design",
        "Role-Based Admin Interface",
        "Responsive Web Application Development"
    ],
    buyLink: "/contact?project=fleetstream-erp",
    customiseLink: "/contact?service=erp-dashboard-development",
    year: "2026",
    featured: true,
    featuredTag: "Fleet Operations ERP",
    seo: {
        metaTitle: "FleetStream ERP | Pre-Built Fleet & Car Rental Management Software — Mindtrix Media",
        metaDescription: "Pre-built FleetStream ERP for transport and car rental businesses: fleet tracking, driver management, expenses, accounts, and audit analytics.",
        keywords: [
            "FleetStream ERP",
            "fleet management ERP software",
            "car rental ERP system",
            "transport operations dashboard",
            "Mindtrix Media"
        ]
    },

    content: [
        {
            type: "text",
            body:
                "FleetStream ERP is a pre-built fleet management and car rental ERP software that unifies vehicle tracking, driver management, trips, expenses, vendors, accounts, and compliance reporting."
        },
        {
            type: "image",
            src: dashboardImg,
            alt: "FleetStream fleet intelligence dashboard"
        },
        {
            type: "text",
            body:
                "The FleetStream ERP dashboard delivers real-time fleet analytics across revenue, active trips, vehicle utilization, and operational efficiency."
        },
        {
            type: "image",
            src: fleetImg,
            alt: "FleetStream vehicle inventory and maintenance management"
        },
        {
            type: "text",
            body:
                "Vehicle fleet management tracks car rental inventory, trip status, odometer readings, scheduled maintenance, insurance, permits, and mechanical health in one place."
        },
        {
            type: "text",
            body:
                "Driver management software centralizes driver availability, active-trip tracking, contact records, ratings, onboarding, verification status, and driver payroll."
        },
        {
            type: "image",
            src: clientVendorImg,
            alt: "FleetStream client CRM and vendor partner management"
        },
        {
            type: "text",
            body:
                "Fleet CRM and vendor management organize client accounts, receivables, partner fleets, payout terms, compliance status, and regional transport coverage."
        },
        {
            type: "image",
            src: expensesImg,
            alt: "FleetStream fuel and operational expense management"
        },
        {
            type: "text",
            body:
                "Fleet expense tracking logs fuel, repairs, maintenance, and driver allowances so finance and transport teams monitor exact per-vehicle and per-trip costs."
        },
        {
            type: "text",
            body:
                "The fleet accounting workspace unifies ledger entries, vendor payables, tax calculations, operating revenue, expenses, and profit-and-loss reporting."
        },
        {
            type: "image",
            src: auditImg,
            alt: "FleetStream audit analytics and compliance reporting"
        },
        {
            type: "image",
            src: settingsImg,
            alt: "FleetStream system settings and configuration"
        },
        {
            type: "results",
            title: "All-in-One Fleet Management & Car Rental ERP Software",
            body:
                "FleetStream ERP gives car rental and transport companies a unified digital operating system—connecting fleet assets, drivers, finance, vendors, and compliance analytics."
        }
    ]
};
