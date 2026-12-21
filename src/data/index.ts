export type ProjectCategory = "Full Stack" | "Backend & API" | "AI & Systems";

export interface ProjectItem {
  id: number;
  title: string;
  des: string;
  img: string;
  iconLists: string[];
  link: string;
  featured?: boolean;
  category?: ProjectCategory;
}

export interface TestimonialItem {
  quote: string;
  name: string;
  title: string;
  initials: string;
}

export interface TechPartnerItem {
  id: number;
  name: string;
  img: string;
}

export interface WorkExperienceItem {
  id: number;
  title: string;
  org: string;
  duration: string;
  desc: string;
  className: string;
  icon: "layers" | "code" | "briefcase" | "cpu";
}

export interface ApproachPhaseItem {
  id: number;
  order: string;
  title: string;
  des: string;
  animationSpeed: number;
  containerClassName: string;
  colors: number[][];
  dotSize?: number;
}

export interface SocialMediaItem {
  id: number;
  name: string;
  href: string;
  img?: string;
  icon: "github" | "linkedin" | "twitter" | "mail";
}

export const projectCategories: readonly ("All" | ProjectCategory)[] = [
  "All",
  "Full Stack",
  "Backend & API",
  "AI & Systems",
];

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Testimonials", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I prioritize client collaboration, fostering open communication ",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/collab1.jpg",
    spareImg: "",
  },
  {
    id: 2,
    title: "I'm very flexible with time zone communications",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "I constantly try to improve",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Tech enthusiast with a passion for solving problems.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Currently building Agroflow a logistics company",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60 brightness-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/Transport1.jpg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "AgroFlow - Agricultural Logistics Marketplace",
    des: "AgroFlow is a real-time logistics marketplace connecting farmers to transporters to reduce post-harvest loss and streamline the agricultural supply chain.",
    img: "/agroflow.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/fm.svg"],
    link: "https://agroflow.vercel.app",
    featured: true,
    category: "Full Stack",
  },
  {
    id: 2,
    title: "Cognera - AI Study & Revision Companion",
    des: "An intelligent, adaptive AI study assistant designed to optimize academic performance. Features a conversational interaction model, real-time adaptive response mechanisms, and performance-based accuracy assessment.",
    img: "/cognera.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/stream.svg", "/c.svg"],
    link: "https://cognerastudy.vercel.app",
    featured: true,
    category: "AI & Systems",
  },
  {
    id: 3,
    title: "SusuVault - Decentralized Ajo & Susu Platform",
    des: "Trustless rotational savings (Ajo/Esusu/Susu) on Stellar. Soroban smart contracts replace the treasurer, so nobody ever holds the group’s money.",
    img: "/susuvault.png",
    iconLists: ["/re.svg", "/tail.svg", "/ts.svg", "/three.svg", "/c.svg"],
    link: "https://susuvault-ng.vercel.app",
    featured: true,
    category: "Full Stack",
  },
  {
    id: 4,
    title: "Emprola - Digital Product & Software Agency",
    des: "The official digital platform for Emprola, a software agency building custom solutions for businesses and enterprises.",
    img: "/emprola.png",
    iconLists: ["/next.svg", "/tail.svg", "/ts.svg", "/three.svg", "/gsap.svg"],
    link: "https://emprola.vercel.app/",
    featured: true,
    category: "Full Stack",
  },
  {
    id: 5,
    title: "PayLedger Core Banking API",
    des: "Double entry settlement engine built with Java, Spring Boot, and PostgreSQL featuring idempotent payment processing, account reconciliation, and full audit trails.",
    img: "/projects/payledger.svg",
    iconLists: ["/dock.svg", "/ts.svg", "/cloud.svg", "/c.svg"],
    link: "https://github.com/prosperibrahim",
    featured: false,
    category: "Backend & API",
  },
  {
    id: 6,
    title: "DocuPulse Knowledge Engine",
    des: "Retrieval augmented engineering assistant powered by Python, FastAPI, and semantic indexing that answers technical questions with verifiable inline citations.",
    img: "/projects/docupulse.svg",
    iconLists: ["/next.svg", "/ts.svg", "/tail.svg", "/dock.svg"],
    link: "https://github.com/prosperibrahim",
    featured: false,
    category: "AI & Systems",
  },
  {
    id: 7,
    title: "KoraBook Studio Booking Suite",
    des: "Custom scheduling portal and client workspace for creative studios built with Next.js, TypeScript, and PostgreSQL with automated deposit invoicing and calendar sync.",
    img: "/projects/korabook.svg",
    iconLists: ["/next.svg", "/re.svg", "/tail.svg", "/ts.svg", "/fm.svg"],
    link: "https://github.com/prosperibrahim",
    featured: false,
    category: "Full Stack",
  },
  {
    id: 8,
    title: "RouteGrid Dispatch Services",
    des: "Event driven fleet telemetry and order routing platform using Spring Boot, Node.js, and PostgreSQL to coordinate intercity cargo pickups across Nigeria.",
    img: "/projects/routegrid.svg",
    iconLists: ["/dock.svg", "/ts.svg", "/cloud.svg", "/stream.svg"],
    link: "https://github.com/prosperibrahim",
    featured: false,
    category: "Backend & API",
  },
  {
    id: 9,
    title: "SentinelLog Anomaly Monitor",
    des: "Lightweight observability pipeline written in Python and FastAPI that detects API latency spikes and error clusters before incidents impact active users.",
    img: "/projects/sentinellog.svg",
    iconLists: ["/dock.svg", "/ts.svg", "/tail.svg", "/c.svg"],
    link: "https://github.com/prosperibrahim",
    featured: false,
    category: "AI & Systems",
  },
  {
    id: 10,
    title: "PulseOps Inventory & ERP API",
    des: "Modular wholesale inventory and supplier coordination backend engineered with Django, PostgreSQL, and Docker supporting strict role permissions and reporting.",
    img: "/projects/pulseops.svg",
    iconLists: ["/dock.svg", "/cloud.svg", "/ts.svg", "/next.svg"],
    link: "https://github.com/prosperibrahim",
    featured: false,
    category: "Backend & API",
  },
];

export const testimonials: TestimonialItem[] = [
  {
    quote:
      "Working with Prosper felt like adding a seasoned systems architect to our founding team. He translated our agricultural logistics workflows into a dependable full stack platform ahead of schedule and communicated every milestone with clarity.",
    name: "Tunde Adebayo",
    title: "Operations Lead, HarvestLink Logistics",
    initials: "TA",
  },
  {
    quote:
      "Prosper rebuilt our client booking experience with Next.js and TypeScript, turning a slow manual process into a smooth self service portal. Our inquiry conversions jumped within the first month of launch.",
    name: "Chidinma Okafor",
    title: "Creative Director, Studio Kora Lagos",
    initials: "CO",
  },
  {
    quote:
      "Rarely do you find an engineer equally comfortable designing clean Spring Boot APIs and polishing frontend interactions. Prosper thinks carefully about database integrity, edge cases, and long term maintainability.",
    name: "David Mensah",
    title: "Engineering Manager, FinBridge West Africa",
    initials: "DM",
  },
  {
    quote:
      "From initial architecture scoping through final deployment, Prosper brought calm focus and strong technical judgment. His work on our Python and FastAPI automation service saved our analysts hours every week.",
    name: "Amina Bello",
    title: "Product Lead, Veridian Analytics",
    initials: "AB",
  },
  {
    quote:
      "Prosper delivered our agency web platform with crisp visual craft, fast page loads, and thoughtful attention to detail on mobile devices. He listens closely, ships cleanly, and follows through after release.",
    name: "Samuel Eze",
    title: "Co Founder, Emprola Digital",
    initials: "SE",
  },
];

export const companies: TechPartnerItem[] = [
  {
    id: 1,
    name: "Next.js",
    img: "/next.svg",
  },
  {
    id: 2,
    name: "TypeScript",
    img: "/ts.svg",
  },
  {
    id: 3,
    name: "React",
    img: "/re.svg",
  },
  {
    id: 4,
    name: "Tailwind CSS",
    img: "/tail.svg",
  },
  {
    id: 5,
    name: "Docker",
    img: "/dock.svg",
  },
  {
    id: 6,
    name: "Cloudinary",
    img: "/cloud.svg",
  },
];

export const workExperience: WorkExperienceItem[] = [
  {
    id: 1,
    title: "Full Stack Engineering Fellow",
    org: "TS Academy",
    duration: "6 months",
    desc: "Completed intensive full stack software engineering training and delivered production capstone projects using TypeScript, React, Node.js, and PostgreSQL.",
    className: "md:col-span-2",
    icon: "layers",
  },
  {
    id: 2,
    title: "Web Development Trainee",
    org: "HiiT Plc Ikeja",
    duration: "6 months",
    desc: "Built strong foundations in responsive frontend design, server side web programming, relational databases, and collaborative capstone projects.",
    className: "md:col-span-2",
    icon: "code",
  },
  {
    id: 3,
    title: "Freelance Web Engineer",
    org: "Independent Practice",
    duration: "Ongoing",
    desc: "Designed and shipped custom portfolio websites and booking platforms for creatives, studios, and growing digital brands focused on speed and conversion.",
    className: "md:col-span-2",
    icon: "briefcase",
  },
  {
    id: 4,
    title: "Software & AI Engineer",
    org: "AgroFlow & Systems",
    duration: "Current",
    desc: "Building AgroFlow and scalable full stack systems with Java, Spring Boot, PostgreSQL, and Next.js alongside applied Python and FastAPI workflows.",
    className: "md:col-span-2",
    icon: "cpu",
  },
];

export const approachPhases: ApproachPhaseItem[] = [
  {
    id: 1,
    order: "Phase 1",
    title: "Planning & Architecture",
    des: "We align on product goals, domain boundaries, data models, and system architecture so every technical choice supports reliability and future growth.",
    animationSpeed: 4.2,
    containerClassName: "bg-surface",
    colors: [
      [182, 154, 104],
      [203, 180, 134],
    ],
    dotSize: 2.5,
  },
  {
    id: 2,
    order: "Phase 2",
    title: "Development & Progress Updates",
    des: "Once the blueprint is approved, I build iteratively across backend services and frontend interfaces while sharing clear demos and steady updates at every milestone.",
    animationSpeed: 3.2,
    containerClassName: "bg-elevated",
    colors: [
      [240, 237, 229],
      [182, 154, 104],
    ],
    dotSize: 2.5,
  },
  {
    id: 3,
    order: "Phase 3",
    title: "Testing, Deployment & Launch",
    des: "Before release, every flow is verified for performance, security, and responsiveness across devices, followed by smooth cloud deployment and post launch support.",
    animationSpeed: 3.8,
    containerClassName: "bg-surface",
    colors: [
      [203, 180, 134],
      [167, 161, 150],
    ],
    dotSize: 2.5,
  },
];

export const contactEmail = "ahmedibrahimprosper22@gmail.com";

export const socialMedia: SocialMediaItem[] = [
  {
    id: 1,
    name: "GitHub",
    href: "https://github.com/fretdev",
    img: "/git.svg",
    icon: "github",
  },
  {
    id: 2,
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ahmed-prosper-2a6454432/",
    img: "/link.svg",
    icon: "linkedin",
  },
  {
    id: 3,
    name: "X",
    href: "https://x.com/Fretdev001",
    img: "/twit.svg",
    icon: "twitter",
  },
  {
    id: 4,
    name: "Email",
    href: `mailto:${contactEmail}`,
    icon: "mail",
  },
];
