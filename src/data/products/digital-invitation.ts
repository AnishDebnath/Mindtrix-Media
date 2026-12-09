import { mediaUrl } from '@/utils/media';

const coverDemoVideo = mediaUrl('products/digital-invitation/cover-demo.mp4');
const invitationCoverImg = mediaUrl('products/digital-invitation/cover.jpg');
const invitationExperienceImg = mediaUrl('products/digital-invitation/experience.jpg');
const invitationDetailsImg = mediaUrl('products/digital-invitation/details.jpg');
const invitationVenueImg = mediaUrl('products/digital-invitation/venue.jpg');

export const digitalInvitation = {
  id: "digital-invitation",
  title: "Digital Invitation",
  category: "Digital Product",
  image: coverDemoVideo,
  client: "Mindtrix Media",
  industry: "Events, Weddings & Digital Stationery",
  subtitle:
    "A beautiful, mobile-first invitation experience for celebrations worth remembering.",
  description:
    "Turn an event invitation into an immersive, shareable digital experience. Each invitation is designed for effortless viewing on a phone, combining personal photographs, event details, countdowns, venue information, schedules, and simple guest actions in one elegant scrolling story.",
  services: [
    "Mobile-First Invitation Design",
    "Personal Photo Story Layout",
    "Live Event Countdown",
    "One-Tap Calendar Save",
    "Program & Schedule Showcase",
    "Venue & Google Maps Directions",
    "WhatsApp & Link Sharing",
    "Custom Celebration Styling"
  ],
  liveLink: "/contact?product=digital-invitation",
  liveLabel: "Live Preview",
  buyLink: "/contact?product=digital-invitation",
  customiseLink: "/contact?service=custom-digital-invitation",
  featured: true,
  featuredTag: "Events & Celebrations",
  year: "2026",

  features: [
    "Mobile-first vertical invitation layout",
    "Personal photo story with family portraits",
    "Live event countdown timer",
    "One-tap calendar save for guests",
    "Clear program and event schedule",
    "Venue details with Google Maps directions",
    "Instant sharing via WhatsApp, SMS, or email",
    "Custom typography, colors, and celebration styling"
  ],

  seo: {
    metaTitle: "Digital Invitation | Mobile-First Wedding & Event Invitation",
    metaDescription:
      "Turn an event invitation into an immersive, shareable digital experience with live countdowns, one-tap calendar save, event schedule, and venue directions.",
    keywords: [
      "digital invitation",
      "online wedding invitation",
      "mobile event invitation",
      "digital invite with RSVP",
      "interactive event invitation",
      "anniversary digital invitation"
    ]
  },

  content: [
    {
      type: "text",
      body:
        "Created around the way people actually receive invitations today, Digital Invitation opens instantly from a shared link and guides guests through the celebration in one graceful vertical scroll. It feels personal, polished, and effortless—from the first welcome screen to the venue directions."
    },
    {
      type: "image",
      src: invitationCoverImg,
      alt: "A richly designed anniversary invitation opening screen on mobile."
    },
    {
      type: "results",
      title: "Designed for Meaningful Guest Experiences",
      body:
        "An elegant first impression before the event begins, a single link for every essential celebration detail, simple mobile actions for calendar saving and directions, and a keepsake-worthy digital story guests can revisit."
    },
    {
      type: "image",
      src: invitationExperienceImg,
      alt: "Guests viewing a personal photo-led digital invitation on a phone."
    },
    {
      type: "text",
      body:
        "The invitation is not just informational—it is personal. Family portraits, milestone memories, and meaningful images are placed throughout the experience to make every guest feel connected to the people and story behind the celebration."
    },
    {
      type: "image",
      src: invitationDetailsImg,
      alt: "Mobile invitation showing calendar, countdown, event schedule, and celebration details."
    },
    {
      type: "results",
      title: "Everything Guests Need, Right at Their Fingertips",
      body:
        "Event dates, live countdowns, a visual schedule, dress code, a personal note from the family, venue information, and contact details are all organized into intuitive sections. Guests simply scroll, tap, and arrive prepared."
    },
    {
      type: "image",
      src: invitationVenueImg,
      alt: "Mobile invitation venue section with directions and calendar actions."
    },
    {
      type: "results",
      title: "Ideal for Every Milestone Celebration",
      body:
        "Built for wedding and anniversary celebrations, engagements, receptions, milestone birthdays, family ceremonies, cultural occasions, and destination celebrations—delivering one private link that works on every phone."
    }
  ]
};
