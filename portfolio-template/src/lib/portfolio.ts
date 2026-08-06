export type NavItem = { label: string; href: string };

export type ExpertiseItem = {
  index: string;
  title: string;
  description: string;
};

export type Project = {
  index: string;
  title: string;
  category: string;
  year: string;
  image: string;
  imageAlt: string;
};

export type JournalEntry = {
  title: string;
  tag: string;
  date: string;
};

export const brand = "Krut";

export const navItems: NavItem[] = [
  { label: "HOME", href: "#home" },
  { label: "ABOUT", href: "#about" },
  { label: "SERVICES", href: "#expertise" },
  { label: "PROJECTS", href: "#projects" },
  { label: "BLOG", href: "#journal" },
  { label: "CONTACT", href: "#contact" },
];

export const heroPortrait = {
  src: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1600&auto=format&fit=crop",
  alt: "Black and white portrait of Krut Walker, a man with a beard looking forward",
};

export const clientAvatars = [
  {
    src: "https://randomuser.me/api/portraits/men/32.jpg",
    alt: "Client profile — Alan Reyes",
  },
  {
    src: "https://randomuser.me/api/portraits/women/44.jpg",
    alt: "Client profile — Mira Chen",
  },
  {
    src: "https://randomuser.me/api/portraits/men/86.jpg",
    alt: "Client profile — Tomas Beck",
  },
];

export const bio =
  "I'm Krut — a UX/UI designer working with founders and design-led brands to shape digital products that feel inevitable. Ten years of pairing rigorous research with a sharp, minimal visual language.";

export const expertiseItems: ExpertiseItem[] = [
  {
    index: "01",
    title: "UX RESEARCH",
    description:
      "Interviews, journey mapping and usability testing that turn ambiguity into a clear, defensible product direction.",
  },
  {
    index: "02",
    title: "VISUAL DESIGN",
    description:
      "Distinctive interfaces and typography-led design systems built on hierarchy, rhythm and generous negative space.",
  },
  {
    index: "03",
    title: "MOTION DESIGN",
    description:
      "Micro-interactions and narrative motion that give products a sense of weight, timing and quiet confidence.",
  },
  {
    index: "04",
    title: "PROTOTYPING",
    description:
      "High-fidelity interactive prototypes that let teams feel a product long before a single line of code is written.",
  },
];

export const projects: Project[] = [
  {
    index: "01",
    title: "NORTHWIND",
    category: "Fintech Platform",
    year: "2026",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Black and white dashboard interface for the Northwind fintech platform",
  },
  {
    index: "02",
    title: "MONOGRID",
    category: "Design System",
    year: "2025",
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Black and white interface of the Monogrid design system",
  },
  {
    index: "03",
    title: "ATLAS",
    category: "Travel · Editorial App",
    year: "2024",
    image:
      "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?q=80&w=2000&auto=format&fit=crop",
    imageAlt: "Black and white editorial interface sketch for the Atlas travel app",
  },
];

export const journalEntries: JournalEntry[] = [
  {
    title: "The discipline of the grid",
    tag: "Design Systems",
    date: "06.2026",
  },
  {
    title: "Whitespace is a feature",
    tag: "UX Notes",
    date: "04.2026",
  },
  {
    title: "Monochrome is never boring",
    tag: "Visual Essays",
    date: "02.2026",
  },
];

export const stats = [
  { value: "120", suffix: "+", label: "Projects shipped" },
  { value: "09", suffix: "", label: "Years of practice" },
  { value: "38", suffix: "", label: "Design awards" },
  { value: "100", suffix: "+", label: "Five-star reviews" },
];
