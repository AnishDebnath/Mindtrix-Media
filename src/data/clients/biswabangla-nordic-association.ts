import { mediaUrl } from '@/utils/media';

const logoImg = mediaUrl('brand logo/biswabangla-nordic-association.png');
const coverDemoVideo = mediaUrl('clients/biswabangla-nordic-association/cover-demo.mp4');
const coverImg = mediaUrl('clients/biswabangla-nordic-association/cover.jpg');
const invitationImg = mediaUrl('clients/biswabangla-nordic-association/opening-invitation.jpg');
const homeImg = mediaUrl('clients/biswabangla-nordic-association/homepage.jpg');
const scheduleImg = mediaUrl('clients/biswabangla-nordic-association/five-day-schedule.jpg');
const venueImg = mediaUrl('clients/biswabangla-nordic-association/venue-travel.jpg');
const rsvpImg = mediaUrl('clients/biswabangla-nordic-association/rsvp-mobile-experience.jpg');

export const biswabanglaNordicAssociation = {
    id: "biswabangla-nordic-association",
    title: "Biswabangla Nordic Association",
    category: "Customized",
    image: coverDemoVideo,
    logo: logoImg,
    client: "Biswabangla Nordic Association",
    industry: "Community, Cultural Events & Nonprofit",
    subtitle:
        "A bilingual digital invitation and event-planning experience for the 5th Annual Durga Puja Celebration in Denmark.",
    description:
        "Biswabangla Nordic Association needed a meaningful digital home for its 2026 Durga Puja celebration—one that could carry Bengali cultural identity while making essential event information, rituals, venue details, RSVP planning, contributions, and community sharing effortless for families across Denmark and Scandinavia.",
    services: [
        "Digital Experience Strategy",
        "UI/UX Design",
        "Bilingual Content Design",
        "Event Website Development",
        "Responsive Web Design",
        "RSVP Experience Design",
        "Donation & Contribution Flow",
        "Community Engagement Design"
    ],
    liveLink: "https://biswabanglanordicassociation.mindtrixmedia.com/",
    liveLabel: "View Live",
    buyLink: "/contact?project=biswabangla-nordic-association",
    customiseLink: "/contact?service=event-website-development",
    year: "2026",
    featured: true,
    featuredTag: "Cultural Event Website",
    seo: {
        metaTitle: "Biswabangla Nordic Association | Bilingual Durga Puja Event Website — Mindtrix Media",
        metaDescription: "Bilingual digital invitation and event-planning website for Biswabangla Nordic Association's 5th Annual Durga Puja in Denmark with 5-day schedule, venue guide, and mobile RSVP.",
        keywords: [
            "Biswabangla Nordic Association",
            "Durga Puja Denmark website",
            "bilingual cultural event website",
            "digital invitation and RSVP website",
            "community event web design",
            "Mindtrix Media"
        ]
    },

    content: [
        {
            type: "text",
            body:
                "Biswabangla Nordic Association's bilingual cultural event website serves as a digital Durga Puja invitation for Bengali families and the Nordic community across Denmark and Scandinavia."
        },
        {
            type: "image",
            src: coverImg,
            alt: "Biswabangla Nordic Association bilingual cultural event website and Durga Puja digital invitation cover."
        },
        {
            type: "text",
            body:
                "The ceremonial digital invitation opens with Biswabangla Nordic Association branding, 5th Annual Durga Puja 2026 details, Bengali greetings, and one-click event entry."
        },
        {
            type: "image",
            src: invitationImg,
            alt: "Biswabangla Nordic Association Durga Puja digital invitation design"
        },
        {
            type: "image",
            src: homeImg,
            alt: "Biswabangla Nordic Association Durga Puja homepage design"
        },
        {
            type: "text",
            body:
                "The Durga Puja event homepage highlights festival dates, the Vanløse Copenhagen venue, cultural heritage storytelling, and quick navigation to the full programme and RSVP."
        },
        {
            type: "image",
            src: scheduleImg,
            alt: "Five-day Durga Puja ritual schedule and cultural programme interface"
        },
        {
            type: "text",
            body:
                "An interactive five-day Durga Puja schedule organizes Pushpanjali timings, bhog, cultural performances, community dinners, and Maha Ashtami rituals in one structured timetable."
        },
        {
            type: "image",
            src: venueImg,
            alt: "Durga Puja venue and Copenhagen travel information design"
        },
        {
            type: "text",
            body:
                "The Copenhagen venue and travel guide provides Vanløse address details, public-transport routes, parking, accessibility info, and direct map directions."
        },
        {
            type: "image",
            src: rsvpImg,
            alt: "Biswabangla Nordic Association mobile RSVP interface"
        },
        {
            type: "text",
            body:
                "A mobile-first event RSVP form collects guest attendance, adult and child counts, selected Puja days, and dietary requests for effortless community hospitality planning."
        },
        {
            type: "text",
            body:
                "The community contribution and contact section integrates family/single donation details, MobilePay and bank transfer options, organiser helplines, and WhatsApp support."
        },
        {
            type: "results",
            title: "A Digital Invitation That Brings a Community Together",
            body:
                "The finished experience gives the association one beautiful, dependable place to welcome guests, share Bengali cultural heritage, organise a multi-day celebration, receive RSVPs, communicate contribution details, and spread the invitation throughout the Nordic community."
        }
    ]
};
