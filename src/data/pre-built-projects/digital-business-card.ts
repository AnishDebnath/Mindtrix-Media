import { mediaUrl } from '@/utils/media';

const coverImg = mediaUrl('pre-built/digital-business-card/cover.jpg');
const introImg = mediaUrl('pre-built/digital-business-card/shareable-digital-business-card.jpg');
const mobileMeetingImg = mediaUrl('pre-built/digital-business-card/business-owner-meeting.jpg');
const capabilityImg = mediaUrl('pre-built/digital-business-card/manufacturing-capabilities.jpg');
const trustImg = mediaUrl('pre-built/digital-business-card/heritage-leadership-trust.jpg');
const inquiryImg = mediaUrl('pre-built/digital-business-card/contact-inquiry.jpg');

export const digitalBusinessCard = {
    id: "b2b-digital-business-card",
    title: "Digital Business Card",
    category: "Custom",
    image: coverImg,
    client: "Pre-Built Solution",
    industry: "Industrial Manufacturing & Export",
    subtitle:
        "A mobile-first digital business card designed to present manufacturing credibility, global contact points, and inquiry access in one shareable experience.",
    description:
        "This digital business card was created for an industrial manufacturer that needed a smarter alternative to traditional printed cards. It gives prospects a quick, professional way to understand the business, review core capabilities, access trust signals, save contact details, and begin a business conversation from any device.",
    services: [
        "Digital Business Card Strategy",
        "Mobile-First UI/UX Design",
        "B2B Brand Presentation",
        "Contact & Inquiry Design",
        "Capability Highlights",
        "Digital Catalogue Access",
        "Responsive Website Development",
        "Shareable Lead Generation Experience"
    ],
    buyLink: "/contact?project=digital-business-card",
    customiseLink: "/contact?service=digital-business-card",
    year: "2026",
    featured: true,
    featuredTag: "Digital Business Card",
    seo: {
        metaTitle: "Digital Business Card | Pre-Built Mobile-First B2B Card — Mindtrix Media",
        metaDescription: "Pre-built mobile-first digital business card for manufacturers and B2B teams to share capabilities, trust signals, and direct enquiry links.",
        keywords: [
            "digital business card",
            "B2B digital visiting card",
            "mobile-first business card",
            "shareable company profile card",
            "Mindtrix Media"
        ]
    },

    content: [
        {
            type: "text",
            body:
                "Digital Business Card is a pre-built mobile-first B2B digital visiting card that showcases company capabilities, certifications, global contacts, and direct enquiry links."
        },
        {
            type: "image",
            src: introImg,
            alt: "Mobile-first industrial digital business card design"
        },
        {
            type: "text",
            body:
                "Built for trade shows, factory visits, and B2B sales meetings, the mobile digital business card lets prospects view company credentials, industry focus, and instant contact options."
        },
        {
            type: "image",
            src: mobileMeetingImg,
            alt: "Prospect viewing a digital business card with a business owner"
        },
        {
            type: "text",
            body:
                "Replacing printed visiting cards, a single shareable digital business card URL positions your manufacturing brand as modern, organized, and ready for global B2B deals."
        },
        {
            type: "image",
            src: capabilityImg,
            alt: "Industrial capabilities displayed through a digital business card"
        },
        {
            type: "text",
            body:
                "Industrial capability highlights showcase manufacturing capacity, engineering support, export readiness, and OEM production without cluttering the mobile screen."
        },
        {
            type: "image",
            src: trustImg,
            alt: "Trust credentials and quality assurance digital business card section"
        },
        {
            type: "text",
            body:
                "ISO certifications, manufacturing heritage, quality standards, and global shipping coverage build immediate buyer trust before the first sales call."
        },
        {
            type: "image",
            src: inquiryImg,
            alt: "Digital business card inquiry and contact experience"
        },
        {
            type: "text",
            body:
                "The built-in B2B enquiry form captures product catalogue requests, quotation enquiries, and direct WhatsApp or phone connections right from the digital card."
        },
        {
            type: "results",
            title: "Mobile-First Digital Business Card for B2B Lead Generation",
            body:
                "Digital Business Card gives manufacturers and B2B sales teams a shareable, mobile-first lead-generation asset that turns every networking conversation into a qualified enquiry."
        }
    ]
};
