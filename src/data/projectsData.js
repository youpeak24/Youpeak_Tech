// `link` is only set for sites that are online. For a "Coming Soon" project, add the link and
<<<<<<< HEAD
// change the status to "Live" once its domain is deployed. A project gets its own page at
// /projects/<slug> when it has an entry in caseStudies.js.
export const projectsData = [
  { slug: 'youpeak', year: '2026', title: 'YouPeak', industry: 'Entertainment', desc: 'Video rewards app and creator platform: watch videos and Bites, follow creators and earn rewards.', link: 'https://www.youpeak.org/', image: '/projects/youpeak.jpg', tech: ['React', 'Vite', 'Firebase'], status: 'Live' },
  { slug: 'si-coin', year: '2026', title: 'SI Coin', industry: 'Digital assets', desc: 'Platform for the SI Token on Solana, covering tokenomics, wallets, roadmap and whitepaper.', link: 'https://www.sicoinx.com/', image: '/projects/sicoin.jpg', tech: ['React', 'TypeScript', 'Firebase', 'React Native'], status: 'Live' },
  { slug: 'vk-vacations', year: '2026', title: 'VK Vacations', industry: 'Travel', desc: 'Travel agency website for domestic and international holidays, honeymoon packages and South Indian temple tours.', link: 'https://www.vkvacations.in/', image: '/projects/vkvacations.jpg', tech: ['React', 'TypeScript', 'Firebase'], status: 'Live' },
  { slug: 'vks-film-production', year: '2026', title: 'VKS Film Production', industry: 'Film', desc: 'Cinematic website for a film production house offering film production, cinematography and post-production.', link: 'https://www.vksfilm.com/', image: '/projects/vksfilm.jpg', tech: ['React', 'Tailwind CSS', 'GSAP'], status: 'Live' },
  { slug: 'vk-gold', year: '2026', title: 'VK Gold', industry: 'Gold and jewellery', desc: 'Plain-language guide to gold purity, BIS hallmarking in India and caring for gold jewellery.', link: 'https://www.vkgold.in/', image: '/projects/vkgold.jpg', tech: ['React', 'TypeScript', 'Vite'], status: 'Live' },
  { slug: 's-vijay-krishnan', year: '2026', title: 'S Vijay Krishnan', industry: 'Personal brand', desc: 'Official website of S Vijay Krishnan, CEO of Youpeak Tech and film producer.', link: 'https://vijaykrishnan.in/', image: '/projects/vijaykrishnan.jpg', tech: ['React', 'TypeScript', 'Firebase'], status: 'Live' },
  { slug: 'fairclaim-foundation', year: '2026', title: 'Fairclaim Foundation', industry: 'Non-profit', desc: 'Foundation website presenting its mission, vision and proposed initiatives on fairness and public education, with a donation section.', image: '/projects/fairclaim.jpg', tech: ['React', 'TypeScript', 'Tailwind CSS'], status: 'Coming Soon' },
  { slug: 'vk-ias-academy', year: '2026', title: 'VK IAS Academy', industry: 'Education', desc: 'Civil services academy website for UPSC CSE and TNPSC preparation, with courses, test series and admission enquiries.', image: '/projects/vkiasacademy.jpg', tech: ['React', 'TypeScript', 'Express'], status: 'Coming Soon' },
  { slug: 'vk-perfumes', year: '2026', title: 'VK Perfumes', industry: 'Manufacturing', desc: 'Brand website for a Tamil Nadu fragrance manufacturer, showcasing its collections and private-label manufacturing.', image: '/projects/vkperfumes.jpg', tech: ['React', 'TypeScript', 'Tailwind CSS'], status: 'Coming Soon' },
  { slug: 'vk-time', year: '2026', title: 'VK Time', industry: 'E-commerce', desc: 'Luxury wristwatch e-commerce store with curated collections, product pages and a watch finder.', image: '/projects/vktime.jpg', tech: ['React', 'TypeScript', 'Express', 'Prisma'], status: 'Coming Soon' },
  { slug: 'vibe-media-networks', year: '2026', title: 'Vibe Media Networks', industry: 'Media', desc: 'Digital talent scouting and influencer marketing agency website with job applications for work-from-home and freelance roles.', image: '/projects/vibemedia.jpg', tech: ['React', 'Tailwind CSS', 'Express'], status: 'Coming Soon' },
]

export const getProject = (slug) => projectsData.find((p) => p.slug === slug)

/** What each technology does, for the technology map. Only technologies used in the projects above. */
export const techRoles = {
  React: 'Interfaces for every website and web app in our portfolio.',
  TypeScript: 'Type checking that catches mistakes before they reach users.',
  'Tailwind CSS': 'A consistent design system written directly in the markup.',
  Firebase: 'Accounts, data and hosting services managed by Google.',
  Vite: 'Fast builds and small production bundles.',
  Express: 'Server-side APIs that handle enquiries, orders and business rules.',
  'React Native': 'Android and iOS apps from one shared codebase.',
  GSAP: 'Precise, scroll-linked animation for expressive sites.',
  Prisma: 'Typed database access for stores and business software.',
}
=======
// change the status to "Live" once its domain is deployed.
export const projectsData = [
  {
    year: "2026",
    title: "YouPeak",
    desc: "Video rewards app and creator platform: watch videos and Bites, follow creators and earn rewards.",
    categories: ["Websites"],
    link: "https://www.youpeak.org/",
    image: "/projects/youpeak.jpg",
    tech: ["React", "Vite", "Firebase"],
    status: "Live",
  },
  {
    year: "2026",
    title: "SI Coin",
    desc: "Platform for the SI Token on Solana, covering tokenomics, wallets, roadmap and whitepaper.",
    categories: ["Websites"],
    link: "https://www.sicoinx.com/",
    image: "/projects/sicoin.jpg",
    tech: ["React", "TypeScript", "Firebase", "React Native"],
    status: "Live",
  },
  {
    year: "2026",
    title: "VK Vacations",
    desc: "Travel agency website for domestic and international holidays, honeymoon packages and South Indian temple tours.",
    categories: ["Websites"],
    link: "https://www.vkvacations.in/",
    image: "/projects/vkvacations.jpg",
    tech: ["React", "TypeScript", "Firebase"],
    status: "Live",
  },
  {
    year: "2026",
    title: "VKS Film Production",
    desc: "Cinematic website for a film production house offering film production, cinematography and post-production.",
    categories: ["Websites"],
    link: "https://www.vksfilm.com/",
    image: "/projects/vksfilm.jpg",
    tech: ["React", "Tailwind CSS", "GSAP"],
    status: "Live",
  },
  {
    year: "2026",
    title: "VK Gold",
    desc: "Plain-language guide to gold purity, BIS hallmarking in India and caring for gold jewellery.",
    categories: ["Websites"],
    link: "https://www.vkgold.in/",
    image: "/projects/vkgold.jpg",
    tech: ["React", "TypeScript", "Vite"],
    status: "Live",
  },
  {
    year: "2026",
    title: "S Vijay Krishnan",
    desc: "Official website of S Vijay Krishnan, CEO of Youpeak Tech and film producer.",
    categories: ["Websites"],
    link: "https://vijaykrishnan.in/",
    image: "/projects/vijaykrishnan.jpg",
    tech: ["React", "TypeScript", "Firebase"],
    status: "Live",
  },
  {
    year: "2026",
    title: "Fairclaim Foundation",
    desc: "Foundation website presenting its mission, vision and proposed initiatives on fairness and public education, with a donation section.",
    categories: ["Websites"],
    image: "/projects/fairclaim.jpg",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    status: "Coming Soon",
  },
  {
    year: "2026",
    title: "VK IAS Academy",
    desc: "Civil services academy website for UPSC CSE and TNPSC preparation, with courses, test series and admission enquiries.",
    categories: ["Websites"],
    image: "/projects/vkiasacademy.jpg",
    tech: ["React", "TypeScript", "Express"],
    status: "Coming Soon",
  },
  {
    year: "2026",
    title: "VK Perfumes",
    desc: "Brand website for a Tamil Nadu fragrance manufacturer, showcasing its collections and private-label manufacturing.",
    categories: ["Websites"],
    image: "/projects/vkperfumes.jpg",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    status: "Coming Soon",
  },
  {
    year: "2026",
    title: "VK Time",
    desc: "Luxury wristwatch e-commerce store with curated collections, product pages and a watch finder.",
    categories: ["Websites"],
    image: "/projects/vktime.jpg",
    tech: ["React", "TypeScript", "Express", "Prisma"],
    status: "Coming Soon",
  },
  {
    year: "2026",
    title: "Vibe Media Networks",
    desc: "Digital talent scouting and influencer marketing agency website with job applications for work-from-home and freelance roles.",
    categories: ["Websites"],
    image: "/projects/vibemedia.jpg",
    tech: ["React", "Tailwind CSS", "Express"],
    status: "Coming Soon",
  },
];

export const statusColors = {
  Live: "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Coming Soon": "bg-amber-50 text-amber-700 border-amber-200",
  "In Development": "bg-brand-50 text-brand-700 border-brand-200",
  Completed: "bg-teal-50 text-teal-700 border-teal-200",
};
>>>>>>> 80f00bc2877365e13075e263c059c91ebc77543f
