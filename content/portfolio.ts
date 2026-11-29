export type ProjectStatus = "Built" | "Exploration" | "Concept" | "Ongoing";

export type Project = {
  slug: string;
  number: string;
  category: string;
  title: string;
  status: ProjectStatus;
  summary: string;
  detail: string;
  tags: string[];
  display: string[];
};

export const projects: Project[] = [
  {
    slug: "takagone",
    number: "01",
    category: "Personal finance · Web app",
    title: "TakaGone!",
    status: "Built",
    summary: "A personal expense tracker shaped around everyday spending across currencies.",
    detail: "TakaGone! is a single-file browser app for tracking expenses across multiple currencies. It includes grocery itemization, Light, Dark and AMOLED themes, and client-side import and export. It is a practical utility project, not a commercial product.",
    tags: ["Web app", "Multi-currency", "Local data"],
    display: ["Track everyday spending", "Group grocery items", "Choose a comfortable theme", "Import or export data locally"],
  },
  {
    slug: "jarvis",
    number: "02",
    category: "Desktop assistant · Windows",
    title: "Jarvis",
    status: "Concept",
    summary: "A proposed assistant for natural-language PC workflows with visible action feedback.",
    detail: "Jarvis is a product concept for a Windows assistant that could connect voice input to PC tasks. The design brief includes clear ready, working and muted states. Implementation is not confirmed, so this page describes the idea rather than a finished application.",
    tags: ["Windows", "Python direction", "Voice UX"],
    display: ["Natural-language workflows", "Visible action states", "Voice interaction concept", "Permission-aware actions"],
  },
  {
    slug: "netspeed-monitor",
    number: "03",
    category: "Windows utility · Systems",
    title: "NetSpeed Monitor",
    status: "Concept",
    summary: "A lightweight system-tray utility concept for network speed and connection quality.",
    detail: "The concept brings live throughput together with latency, jitter, packet loss and usage history. Requirements focus on a useful, readable utility with low resource use. A completed implementation is not confirmed.",
    tags: ["Windows", "Networking", "Utility"],
    display: ["Download and upload throughput", "Latency and packet loss", "Adapter awareness", "Historical usage views"],
  },
  {
    slug: "syxlor-events",
    number: "04",
    category: "Web experience · Community",
    title: "Syxlor Events",
    status: "Exploration",
    summary: "An evolving event-server website direction for clearer information and community access.",
    detail: "The project explores information architecture, visual identity and responsive UX for a Minecraft event community. Earlier requirements include event pages, rules, leaderboards and community links. Production completion is not confirmed.",
    tags: ["Web", "UX", "Community"],
    display: ["Event discovery and rules", "Responsive page structure", "Community-oriented calls to action", "Status-led feature planning"],
  },
  {
    slug: "jellyfin-tailscale",
    number: "05",
    category: "Self-hosting · Systems",
    title: "Personal media setup",
    status: "Ongoing",
    summary: "A personal Jellyfin library made reachable across devices with Tailscale.",
    detail: "This personal setup combines a Jellyfin media server with Tailscale for access between trusted devices. It reflects hands-on exploration of Windows administration and self-hosted services; it is not a commercial hosting service.",
    tags: ["Jellyfin", "Tailscale", "Windows"],
    display: ["Personal media library", "Private device-to-device access", "Windows-based setup", "Ongoing experimentation"],
  },
  {
    slug: "syxlor-systems",
    number: "06",
    category: "Game systems · Minecraft",
    title: "Syxlor server systems",
    status: "Exploration",
    summary: "Iterative planning and configuration for event rules, menus and lobby experiences.",
    detail: "This work covers Minecraft server experience ideas, including event rules, navigation menus and welcome interactions. Requirements and configuration experiments are documented, while the finished status of individual features varies.",
    tags: ["Minecraft", "Configuration", "UX"],
    display: ["Event information flows", "Server menu concepts", "Lobby interaction ideas", "Version-aware configuration"],
  },
];

export const focusAreas = [
  { number: "01", title: "Software and useful tools", text: "Programming foundations, product thinking, and small applications shaped around everyday tasks." },
  { number: "02", title: "Systems and computers", text: "PC hardware, operating systems, configuration, troubleshooting, and networking fundamentals." },
  { number: "03", title: "Creative technology", text: "Digital design, 3D and CGI interests, AI-assisted workflows, and interface concepts." },
];

export const skillGroups = [
  { tier: "Practical experience", skills: ["Canva design and visual branding", "PC assembly and troubleshooting", "Windows setup and configuration", "Personal Jellyfin and Tailscale setup"] },
  { tier: "Working knowledge", skills: ["Front-end web utilities", "JSON data structures", "Video editing with DaVinci Resolve and CapCut", "Technical research and prompt design"] },
  { tier: "Currently learning / exploring", skills: ["Software engineering foundations", "Linux and networking fundamentals", "Local generative AI workflows", "3D and CGI concepts"] },
];

export const contactLinks: { label: string; href: string }[] = [];
