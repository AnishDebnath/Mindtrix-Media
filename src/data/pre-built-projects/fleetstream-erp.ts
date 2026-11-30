import coverImg from "@/assets/pre-built/fleetstream-erp/cover.png";
import dashboardImg from "@/assets/pre-built/fleetstream-erp/dashboard.png";
import fleetImg from "@/assets/pre-built/fleetstream-erp/ecosystem.png";
import clientVendorImg from "@/assets/pre-built/fleetstream-erp/driver-client-vendor.png";
import expensesImg from "@/assets/pre-built/fleetstream-erp/expenses-financial-control.png";
import auditImg from "@/assets/pre-built/fleetstream-erp/audit-analytics.png";
import settingsImg from "@/assets/pre-built/fleetstream-erp/system-settings.png";

export const fleetStreamERP = {
    id: "fleetstream-erp",
    title: "FleetStream ERP",
    category: "Custom",
    image: coverImg,
    client: "FleetStream",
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
    liveLink: "https://fleetstreamerp.netlify.app/",
    liveLabel: "View Live",
    buyLink: "/contact?project=fleetstream-erp",
    customiseLink: "/contact?service=erp-dashboard-development",
    year: "2026",
    featured: true,
    featuredTag: "Fleet Operations ERP",

    content: [
        {
            type: "text",
            body:
                "FleetStream turns disconnected fleet activity into one operational control centre. The platform gives administrators a clear view of vehicles, drivers, trips, expenses, vendors, accounts, and reporting without switching between separate systems."
        },
        {
            type: "image",
            src: dashboardImg,
            alt: "FleetStream fleet intelligence dashboard"
        },
        {
            type: "text",
            body:
                "The dashboard gives teams a fast operational overview through revenue, active-trip, fleet-status, and efficiency indicators. Visual reporting makes availability and performance easier to understand at a glance."
        },
        {
            type: "image",
            src: fleetImg,
            alt: "FleetStream vehicle inventory and maintenance management"
        },
        {
            type: "text",
            body:
                "The fleet ecosystem brings vehicle inventory, trip status, odometer readings, scheduled service, insurance, permits, and mechanical health into a clear card-based management experience."
        },
        {
            type: "text",
            body:
                "Driver management gives operations teams one place to review availability, active-trip status, contact details, rating, onboarding information, verification state, and payroll-related data."
        },
        {
            type: "image",
            src: clientVendorImg,
            alt: "FleetStream client CRM and vendor partner management"
        },
        {
            type: "text",
            body:
                "CRM and vendor modules keep commercial relationships organised. Teams can monitor customer accounts, receivables, partner fleets, payout terms, compliance status, and operating coverage from structured directories."
        },
        {
            type: "image",
            src: expensesImg,
            alt: "FleetStream fuel and operational expense management"
        },
        {
            type: "text",
            body:
                "Fuel, repair, maintenance, and allowance entries are captured as operational logs. This gives finance and fleet teams a shared, current understanding of the cost behind every vehicle and trip."
        },
        {
            type: "text",
            body:
                "The finance workspace connects ledger activity, vendor payables, tax figures, operating revenue, expenses, and profit-and-loss visibility in a single fiscal control environment."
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
            title: "One Operating System for Fleet Performance",
            body:
                "FleetStream creates a reliable digital backbone for day-to-day fleet operations. By unifying asset, workforce, financial, partner, and compliance workflows, it helps teams make faster decisions with clearer operational context."
        }
    ]
};
