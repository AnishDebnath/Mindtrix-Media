import coverImg from "@/assets/pre-built/digital-business-card/cover.png";
import introImg from "@/assets/pre-built/digital-business-card/shareable-digital-business-card.png";
import mobileMeetingImg from "@/assets/pre-built/digital-business-card/business-owner-meeting.png";
import capabilityImg from "@/assets/pre-built/digital-business-card/manufacturing-capabilities.png";
import trustImg from "@/assets/pre-built/digital-business-card/heritage-leadership-trust.png";
import inquiryImg from "@/assets/pre-built/digital-business-card/contact-inquiry.png";

export const digitalBusinessCard = {
    id: "b2b-digital-business-card",
    title: "Digital Business Card",
    category: "Custom",
    image: coverImg,
    client: "Confidential B2B Manufacturer",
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
    liveLink: "#",
    liveLabel: "View Project",
    buyLink: "/contact?project=digital-business-card",
    customiseLink: "/contact?service=digital-business-card",
    year: "2026",
    featured: true,
    featuredTag: "Digital Business Card",

    content: [
        {
            type: "text",
            body:
                "A traditional business card gives a prospect a name and number. This digital version gives them a complete, mobile-ready introduction to the business—its capability, credibility, contact routes, and a direct path to make an enquiry."
        },
        {
            type: "image",
            src: introImg,
            alt: "Mobile-first industrial digital business card design"
        },
        {
            type: "text",
            body:
                "The experience is designed for fast sharing during meetings, factory visits, exhibitions, and sales conversations. A prospect can open the card on their phone and immediately see the company profile, industry focus, global support options, and contact actions."
        },
        {
            type: "image",
            src: mobileMeetingImg,
            alt: "Prospect viewing a digital business card with a business owner"
        },
        {
            type: "text",
            body:
                "Instead of handing over a printed card that may be lost, the business owner can share one digital link. It makes the brand feel organised, modern, and prepared for international B2B conversations."
        },
        {
            type: "image",
            src: capabilityImg,
            alt: "Industrial capabilities displayed through a digital business card"
        },
        {
            type: "text",
            body:
                "Capability highlights turn a compact digital card into a meaningful sales tool. Manufacturing expertise, engineering support, quality commitment, export readiness, and custom project capability can be communicated without overwhelming the visitor."
        },
        {
            type: "image",
            src: trustImg,
            alt: "Trust credentials and quality assurance digital business card section"
        },
        {
            type: "text",
            body:
                "Certification, experience, quality standards, global delivery coverage, and manufacturing proof are organised into concise visual signals. This helps a potential buyer evaluate the business before making first contact."
        },
        {
            type: "image",
            src: inquiryImg,
            alt: "Digital business card inquiry and contact experience"
        },
        {
            type: "text",
            body:
                "A focused inquiry flow lets prospects connect directly from the card. The design supports quick contact, catalogue requests, project discussions, and future business opportunities without requiring a large multi-page website."
        },
        {
            type: "results",
            title: "A Business Card That Continues the Conversation",
            body:
                "The final product is a compact digital sales asset that is easy to share, simple to update, and built for mobile. It helps industrial businesses present themselves professionally wherever a conversation begins."
        }
    ]
};