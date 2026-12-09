import { mediaUrl } from '@/utils/media';

const coverDemoVideo = mediaUrl('products/digital-album/cover-demo.mp4');
const coverImg = mediaUrl('products/digital-album/cover.jpg');
const collectionImg = mediaUrl('products/digital-album/collection.jpg');
const anniversaryCoverImg = mediaUrl('products/digital-album/anniversary-cover.jpg');
const spreadOverviewImg = mediaUrl('products/digital-album/spread-overview.jpg');

export const digitalAlbum = {
  id: "digital-album",
  title: "Digital Album",
  category: "Digital Product",
  image: coverDemoVideo,
  client: "Mindtrix Media",
  industry: "Photography & Digital Keepsakes",
  subtitle: "Turn milestone moments into an elegant, shareable digital keepsake.",
  description:
    "Digital Album is a premium online album experience for photographers, studios and families who want to present meaningful moments in a polished, interactive format. It transforms event photography into a beautifully paced story that can be opened, explored and shared from any device.",
  services: [
    "Interactive Page-Turning Album Experience",
    "Full-Screen Cinematic Spread Viewer",
    "Multi-Album Collection Management",
    "Private Shareable Album Links",
    "Spread Overview & Thumbnail Navigation",
    "Responsive Web Viewing",
    "Album Renewal & Access Management",
    "Custom Cover & Visual Styling"
  ],
  liveLink: "https://dev-suchismita-wedding.mindtrixmedia.com/",
  liveLabel: "Live Preview",
  buyLink: "/contact?product=digital-album",
  customiseLink: "/contact?service=custom-digital-album",
  featured: true,
  featuredTag: "Interactive Keepsake",
  year: "2026",

  features: [
    "Interactive page-turning album experience",
    "Full-screen cinematic spread viewer",
    "Multiple albums within one collection",
    "Shareable private album links",
    "Spread overview and direct page navigation",
    "Responsive viewing across desktop, tablet and mobile",
    "Album renewal and access management",
    "Custom cover and visual styling"
  ],

  seo: {
    metaTitle: "Digital Album | Interactive Online Photo Album & Digital Keepsake",
    metaDescription:
      "Turn milestone moments into an elegant, shareable digital keepsake with Digital Album. Interactive page-turning viewer, full-screen spreads, and private sharing for photographers and families.",
    keywords: [
      "digital album",
      "online photo album",
      "interactive digital album",
      "wedding digital album",
      "digital keepsake",
      "page-turning photo album",
      "photography album software"
    ]
  },

  content: [
    {
      type: "text",
      body:
        "Digital Album gives precious memories a more lasting home than a standard photo folder. Each album is designed as an immersive visual experience, allowing viewers to enjoy a wedding, anniversary, birthday or family celebration as a carefully composed story."
    },
    {
      type: "image",
      src: coverImg,
      alt: "A premium digital album cover displayed in the interactive full-screen viewer."
    },
    {
      type: "results",
      title: "A Beautiful Way to Relive Every Chapter",
      body:
        "The album viewer puts the visual story first. Full-screen spreads, subtle page controls, playback options and distraction-free navigation create the feeling of opening a premium printed album—while making every memory easy to access online."
    },
    {
      type: "image",
      src: collectionImg,
      alt: "Digital album collection page showing multiple event albums in one wedding collection."
    },
    {
      type: "text",
      body:
        "A single collection can organise multiple event chapters, such as pre-wedding celebrations, the wedding ceremony, reception, anniversary gatherings or family functions. Each album receives its own cover, date and direct viewing link."
    },
    {
      type: "image",
      src: anniversaryCoverImg,
      alt: "Digital album cover for a golden anniversary celebration."
    },
    {
      type: "results",
      title: "Designed for Milestones That Matter",
      body:
        "From intimate weddings to landmark anniversaries, Digital Album adapts to every occasion. Rich cover designs, event-specific styling and cinematic spreads help each collection feel personal, elegant and worth returning to."
    },
    {
      type: "image",
      src: spreadOverviewImg,
      alt: "Digital album spread overview showing thumbnail navigation for every page."
    },
    {
      type: "text",
      body:
        "The spread overview makes long albums effortless to explore. Viewers can browse page thumbnails, jump to a specific moment and revisit favourite images without losing the flow of the full story."
    },
    {
      type: "results",
      title: "Made to Share, Built to Last",
      body:
        "Digital Album makes it easy to share meaningful moments with family and friends, wherever they are. A secure link, elegant presentation and flexible access management create a keepsake that remains available long after the event."
    }
  ]
};
