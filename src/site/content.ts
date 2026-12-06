/* Site-wide text and links for the cut-paper redesign. Decisions recorded in ~/wiki-personal/concepts/plan-personal-site.md. */

export const FEATURES = {
  /** Services stays off at launch (2026-11-26); the page can be rewritten and switched on later. */
  services: false,
  /** Homepage "From the notebook" strip: off for now (Rick, 2026-12-02) until new posts are planned and written. */
  notebook: false,
  /** Blog nav link and the hero’s "Read the Blog" button: hidden for now (Rick, 2026-12-02), to restore as soon as new
      posts are ready. The /blog pages stay reachable because existing links (Substack, the travel globe) point to them. */
  blog: false,
};

export interface NavItem { label: string; to: string; feature?: keyof typeof FEATURES }
export const NAV: NavItem[] = [
  { label: "Home", to: "/" },
  { label: "Blog", to: "/blog", feature: "blog" },
  { label: "Services", to: "/services", feature: "services" },
  { label: "Resumé", to: "/resume" },
  { label: "About", to: "/about" },
];
export const navItems = () => NAV.filter((n) => !n.feature || FEATURES[n.feature]);

export type ExtKey = "globe" | "github" | "linkedin" | "youtube" | "x";
export const EXT: { key: ExtKey; label: string; href: string; internal?: boolean }[] = [
  { key: "globe", label: "Travel Map", href: "/globe", internal: true },
  { key: "github", label: "GitHub", href: "https://github.com/rsegrest" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ricksegrest/" },
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@ricksegrest" },
  { key: "x", label: "X (Twitter)", href: "https://x.com/ricksegrest" },
];

/* Contact: no email address in the page (spam). Until the /contact form exists, "Email me" goes to the current mailto;
   the plan replaces it with the form or a public alias before launch. */
export const CONTACT_HREF = "mailto:rsegrest77+ghpg@gmail.com?subject=Let%27s%20work%20together";

export const HERO_ACTIONS: { label: string; href: string; primary?: boolean; feature?: keyof typeof FEATURES }[] = [
  { label: "See My Work", href: "#whats-new", primary: true },
  { label: "Read the Blog", href: "/blog", feature: "blog" },
  { label: "Contact Me", href: CONTACT_HREF },
];
export const heroActions = () => HERO_ACTIONS.filter((a) => !a.feature || FEATURES[a.feature]);

export interface CloseAction { label: string; href: string; primary?: boolean }
export const CLOSE = {
  heading: "Let’s build something.",
  body: "Want to build a project, or do you just need some help? I specialize in turning NASA-scale complexity into tools people enjoy using.",
  actions: [
    { label: "Email Me", href: CONTACT_HREF, primary: true },
    { label: "Download Resumé", href: "/resume.pdf" },
    { label: "More About Me", href: "/about" },
  ] as CloseAction[],
};

export const FOOTER = "Rick Segrest · Huntsville, AL";

/** Gallery shelves: three groups instead of nine categories, so no shelf holds a single card. */
export const SHELVES: [string, string[]][] = [
  ["AI & agents", ["AI Tools", "Agent Infrastructure", "Experiments"]],
  ["Work & apps", ["NASA / Enterprise", "Web Apps", "Tools", "Educational"]],
  ["Retro games & libraries", ["Retro Games", "Libraries"]],
];
