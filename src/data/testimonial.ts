import tphCover from "@/assets/clients/the-photographer-house/cover.png";
import charuCover from "@/assets/clients/charufence/applications.png";
import gaurLinkCover from "@/assets/clients/gaurlink/cover.png";
import bnaCover from "@/assets/clients/biswabangla-nordic-association/opening-invitation.png";

export interface ImageTestimonial {
    name: string;
    title: string;
    text: string;
    image: string;
}

export interface ScrollTestimonial {
    handle: string;
    name: string;
    text: string;
}

export interface ProductTestimonial {
    name: string;
    handle: string;
    avatar: string;
    text: string;
}

export const imageTestimonials: ImageTestimonial[] = [
    {
        name: "The Photographer House",
        title: "Photography & Cinematography Studio, Kolkata",
        text: "Mindtrix Media brought our wedding galleries, cinematic films, and online booking together into one cohesive portfolio—making it effortless for couples and brands to explore our work and enquire.",
        image: tphCover
    },
    {
        name: "Charu Enterprises",
        title: "Industrial Fence Fittings Manufacturer & Exporter",
        text: "Mindtrix Media built our searchable B2B fence fittings catalogue with technical specs, global shipping details, and direct RFQ forms—giving international buyers a fast, reliable way to source from us.",
        image: charuCover
    },
    {
        name: "GaurLink",
        title: "Factory-Direct Fence Hardware Supplier, USA",
        text: "Mindtrix Media positioned our factory-direct fence hardware, ASTM-grade quality, and nationwide US duty-paid freight clearly—streamlining wholesale product discovery and RFQ enquiries.",
        image: gaurLinkCover
    },
    {
        name: "Biswabangla Nordic Association",
        title: "Cultural Community & Events, Denmark",
        text: "Mindtrix Media crafted a bilingual Durga Puja digital invitation and event hub that made 5-day schedules, venue travel info, and RSVP planning effortless for families across Scandinavia.",
        image: bnaCover
    }
];

export const scrollTestimonials: ScrollTestimonial[] = imageTestimonials.map(({ name, title, text }) => ({
    name,
    handle: title,
    text,
}));

export const productTestimonials: ProductTestimonial[] = [
    {
        name: "Sarah Jenkins",
        handle: "@sjenkins_ceo",
        avatar: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=100&q=80",
        text: "Mindtrix Media completely transformed our online presence. The new UI/UX design and custom e-commerce web development skyrocketed our conversion rates overnight.",
    },
    {
        name: "David Chen",
        handle: "@davidc_tech",
        avatar: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=100&q=80",
        text: "Incredible custom software development! They built a scalable SaaS platform for our operations that handles thousands of daily users with zero lag. Exceptional backend architecture.",
    },
    {
        name: "Elena Rodriguez",
        handle: "@elena_digital",
        avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80",
        text: "The SEO-optimized website design we received from Mindtrix pushed us to page one on Google. Their modern tech stack and attention to responsive design is simply unmatched.",
    },
    {
        name: "Marcus Thorne",
        handle: "@ecommerce_king",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80",
        text: "I bought one of their prebuilt e-commerce templates and it was flawlessly integrated. Fastest loading speeds we've ever had—our bounce rate dropped by 30%.",
    },
    {
        name: "Jameson P.",
        handle: "@startup_guru",
        avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80",
        text: "From website wireframing to full stack app development, the Mindtrix team delivered a premium digital product perfectly suited for our ambitious startup launch.",
    },
    {
        name: "Alex Rivera",
        handle: "@tech_founder",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=100&q=80",
        text: "We needed a complete brand identity redesign along with a custom mobile application. They delivered a world-class UI that our users absolutely love logging into.",
    },
    {
        name: "Sophia Lane",
        handle: "@retail_pro",
        avatar: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=100&q=80",
        text: "Their strategic UX consulting uncovered huge gaps in our customer journey. The subsequent website redesign generated a 200% ROI within the first three months of launching.",
    },
    {
        name: "Michael Ross",
        handle: "@mross_business",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80",
        text: "Truly a top-tier digital agency. They seamlessly migrated our legacy platform to a modern React stack. Blazing fast web apps, clean code, and brilliant frontend design.",
    }
];
