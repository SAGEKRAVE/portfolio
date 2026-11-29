export const site = {
  name: "KRAVE",
  title: "KRAVE — Software, systems & practical technology",
  description: "A personal portfolio exploring software, computer systems and practical technology through learning and hands-on work.",
  origin: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || null,
  keywords: ["KRAVE", "software", "applied technology", "computer systems", "personal portfolio", "practical IT", "creative technology"],
};

export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Focus", href: "/skills" },
  { label: "Contact", href: "/contact" },
];
