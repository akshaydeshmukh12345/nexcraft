import { Clapperboard, Code2, Megaphone, Palette } from "lucide-react";

export const serviceCatalog = [
  {
    number: "01",
    category: "Web Development",
    title: "Web Development",
    shortTitle: "DIGITAL EXPERIENCES",
    description:
      "Modern, responsive websites and digital experiences shaped around your brand and goals.",
    overview:
      "Websites, UI/UX implementation, landing pages and digital functionality.",
    details: [
      "Responsive websites",
      "UI/UX implementation",
      "Landing pages",
      "Website functionality",
    ],
    suitableFor:
      "People and organizations looking to establish or improve a digital presence.",
    icon: Code2,
    visual: "web",
    visualLabel: "CODE / BUILD / LAUNCH",
    path: "/services/web-development",
  },
  {
    number: "02",
    category: "Digital Marketing",
    title: "Social Media & Digital Marketing",
    shortTitle: "BRAND CONNECTIONS",
    description:
      "Creative content and strategic digital activity to help brands connect with their audiences.",
    overview:
      "Social media management, content strategy, campaign planning and brand visibility.",
    details: [
      "Social media management",
      "Content strategy",
      "Social media creatives",
      "Campaign planning",
      "Digital marketing strategy",
    ],
    suitableFor:
      "Brands looking for a considered approach to their digital presence and content.",
    icon: Megaphone,
    visual: "marketing",
    visualLabel: "REACH / ENGAGE / CONNECT",
    path: "/services/social-media-marketing",
  },
  {
    number: "03",
    category: "Video Editing",
    title: "Video Editing",
    shortTitle: "MOTION & STORYTELLING",
    description:
      "Visual storytelling through thoughtful edits, motion and polished video content.",
    overview:
      "Short-form edits, promotional videos, post-production and motion graphics.",
    details: [
      "Short-form videos and reels",
      "Promotional videos",
      "Video post-production",
      "Motion graphics",
      "Visual storytelling",
    ],
    suitableFor:
      "Teams and creators who have a story or footage they want to shape into video.",
    icon: Clapperboard,
    visual: "video",
    visualLabel: "FRAME / MOTION / STORY",
    path: "/services/video-editing",
  },
  {
    number: "04",
    category: "Graphic Design",
    title: "Graphic Designing",
    shortTitle: "VISUAL IDENTITIES",
    description:
      "Purposeful visual communication, identity systems and creative design.",
    overview:
      "Branding, visual identity, social media designs and marketing creatives.",
    details: [
      "Brand identity",
      "Branding assets",
      "Social media designs",
      "Marketing creatives",
      "Typography and visual design",
    ],
    suitableFor:
      "Brands seeking a clear, consistent visual language across their materials.",
    icon: Palette,
    visual: "design",
    visualLabel: "IMAGINE / DESIGN / DEFINE",
    path: "/services/graphic-designing",
  },
];
