/* Homepage card and hero data, first generated 2026-12-02 from the approved comp
   (cutpaper-site-comps-2026-11-25/shared/data.js, data-v2.js, clips-v2.js, hero-scenes.js); edited by hand from here on.
   Shelved projects (System77, Joust Resurrected, Asteroids p5) are left out.
   Projects go live one at a time (Rick, 2026-12-02): only status "published" shows on the homepage.
   Add ?drafts=1 to the URL to preview drafts, which are labeled "Draft". */

export interface HomeProject { id: string; title: string; cat: string; date: string; desc: string; tags: string[]; featured: boolean; image: string; clip: string | null;
  /** "draft" until Rick has reviewed or rewritten it; only "published" projects appear to visitors. */
  status: "draft" | "published" }
export interface HeroScene { key: string; theme: string; label: string; pos?: string; then?: string; handoff?: boolean }

export const HOME_PROJECTS: HomeProject[] = [
 {
  "id": "hermes-mission-control",
  "title": "Hermes Mission Control",
  "cat": "Agent Infrastructure",
  "date": "2026-07-11",
  "desc": "A visual dashboard for my AI assistant that runs 24/7 on my home server. See every conversation, memory, scheduled task and tool it has used, in one place.",
  "tags": [
   "Next.js",
   "React",
   "TypeScript",
   "@base-ui"
  ],
  "featured": true,
  "image": "/media/card/p-hermes.jpg",
  "clip": "/media/clip/card/p-hermes.mp4",
  "status": "draft"
 },
 {
  "id": "local-llm-chat",
  "title": "Local LLM Chat",
  "cat": "AI Tools",
  "date": "2026-07-10",
  "desc": "Talk to AI that runs entirely on your own computer. No cloud, no subscriptions, no data leaving your network. Switch personalities with one click.",
  "tags": [
   "React",
   "TypeScript",
   "Ollama",
   "Tailwind",
   "SSE"
  ],
  "featured": true,
  "image": "/media/card/p-llm.jpg",
  "clip": "/media/clip/card/p-llm.mp4",
  "status": "draft"
 },
 {
  "id": "nasa-proposal-estimator",
  "title": "NASA Proposal Cost Estimator",
  "cat": "NASA / Enterprise",
  "date": "2026-07-13",
  "desc": "Desktop app that puts NASA proposal and budget planning in one place instead of spreadsheet chaos. Projected six-figure cost savings.",
  "tags": [
   "Electron",
   "React",
   "TypeScript",
   "Dataverse",
   "PowerShell"
  ],
  "featured": true,
  "image": "/media/card/p-nasa.jpg",
  "clip": "/media/clip/card/p-nasa.mp4",
  "status": "draft"
 },
 {
  "id": "agentic-patterns-mvps",
  "title": "Agentic Design Patterns MVP",
  "cat": "Experiments",
  "date": "2026-06-27",
  "desc": "Small, runnable demos showing how AI agents think, plan and work together. Clone one, run it, and watch the agent reason in real time.",
  "tags": [
   "Python",
   "Streamlit",
   "Educational",
   "AI Agents"
  ],
  "featured": false,
  "image": "/media/card/p-agentic.jpg",
  "clip": "/media/clip/card/p-agentic.mp4",
  "status": "draft"
 },
 {
  "id": "ux-critique-tool",
  "title": "UX Critique Tool",
  "cat": "AI Tools",
  "date": "2026-06-22",
  "desc": "Upload a screenshot of any app and get an instant design review: the problems, why they matter, and a score.",
  "tags": [
   "AI",
   "Python",
   "Computer Vision",
   "Next.js"
  ],
  "featured": false,
  "image": "/media/card/p-ux.jpg",
  "clip": null,
  "status": "draft"
 },
 {
  "id": "game-clawtroller",
  "title": "Game Clawtroller",
  "cat": "Web Apps",
  "date": "2026-04-01",
  "desc": "A framework for two-player browser games. Share a link with a friend and you're playing. No downloads, no accounts, no servers.",
  "tags": [
   "TypeScript",
   "Next.js",
   "WebRTC",
   "Supabase",
   "Turborepo"
  ],
  "featured": false,
  "image": "/media/card/p-claw.jpg",
  "clip": null,
  "status": "draft"
 },
 {
  "id": "hyperfocus-planner",
  "title": "Hyperfocus Planner",
  "cat": "Web Apps",
  "date": "2026-04-06",
  "desc": "A to-do app that plans your day. Give it your big goals; it breaks them into today's tasks and puts them on your calendar.",
  "tags": [
   "React",
   "TypeScript",
   "Productivity"
  ],
  "featured": false,
  "image": "/media/card/p-hyper.jpg",
  "clip": null,
  "status": "draft"
 },
 {
  "id": "inflation-calculator",
  "title": "Inflation Calculator",
  "cat": "Web Apps",
  "date": "2026-02-03",
  "desc": "Enter any amount from any year since 1913 and see what it's worth today, with a chart of how its value fell over time.",
  "tags": [
   "Python",
   "Flask",
   "React",
   "TypeScript",
   "Chart.js",
   "Docker"
  ],
  "featured": false,
  "image": "/media/card/p-inflation.jpg",
  "clip": null,
  "status": "draft"
 },
 {
  "id": "es-vector-math",
  "title": "ES Vector Math",
  "cat": "Libraries",
  "date": "2024-12-22",
  "desc": "The number-crunching that makes things move on screen, packaged so other developers don't have to reinvent it.",
  "tags": [
   "TypeScript",
   "Math",
   "NPM",
   "Graphics"
  ],
  "featured": false,
  "image": "/media/card/p-vector.jpg",
  "clip": null,
  "status": "draft"
 },
 {
  "id": "motion-and-tween",
  "title": "Motion & Tween",
  "cat": "Libraries",
  "date": "2024-12-22",
  "desc": "The easing, bouncing and smooth acceleration that powered classic Flash animation, modernized for today's web.",
  "tags": [
   "TypeScript",
   "Animation",
   "NPM",
   "Tweening"
  ],
  "featured": false,
  "image": "/media/card/p-tween.jpg",
  "clip": "/media/clip/card/p-tween.mp4",
  "status": "draft"
 },
 {
  "id": "jira-python-book",
  "title": "Jira Python Book",
  "cat": "Educational",
  "date": "2024-10-29",
  "desc": "A 100-page guide that teaches non-programmers to automate their work with Python, born from tools used by 50+ NASA engineers.",
  "tags": [
   "Python",
   "Jira",
   "Atlassian API",
   "DevOps",
   "Book"
  ],
  "featured": false,
  "image": "/media/card/p-jira.jpg",
  "clip": null,
  "status": "draft"
 },
 {
  "id": "pomodoro-vscode",
  "title": "Pomodoro VS Code",
  "cat": "Tools",
  "date": "2023-02-19",
  "desc": "A focus timer inside your code editor. Work 25 minutes, break 5, without leaving your flow.",
  "tags": [
   "TypeScript",
   "VS Code",
   "Extension",
   "Productivity"
  ],
  "featured": false,
  "image": "/media/card/p-pomodoro.jpg",
  "clip": null,
  "status": "draft"
 },
 {
  "id": "react-with-clean-architecture",
  "title": "React + Clean Architecture",
  "cat": "Web Apps",
  "date": "2019-12-08",
  "desc": "A blueprint for keeping large projects organized as they grow, with business logic kept apart from the interface.",
  "tags": [
   "React",
   "TypeScript",
   "Clean Architecture",
   "Recoil"
  ],
  "featured": false,
  "image": "/media/card/p-clean.jpg",
  "clip": null,
  "status": "draft"
 }
];

export const HERO_SCENES: HeroScene[] = [
 {
  "key": "scuba-a3-wreck",
  "theme": "scuba",
  "label": "Wreck"
 },
 {
  "key": "scuba-b3-turtle",
  "theme": "scuba",
  "label": "Diver and turtle"
 },
 {
  "key": "scuba-c1-reef-panorama",
  "theme": "scuba",
  "label": "Reef"
 },
 {
  "key": "scuba-c2-shark",
  "theme": "scuba",
  "label": "Reef shark"
 },
 {
  "key": "scuba-f-d3-wreck-on-floor",
  "theme": "scuba",
  "label": "Looking up"
 },
 {
  "key": "space-a1-moon-earthrise",
  "theme": "space",
  "label": "Earthrise"
 },
 {
  "key": "space-a2-mars-rover",
  "theme": "space",
  "label": "Mars rover"
 },
 {
  "key": "space-a3-launch-watch",
  "theme": "space",
  "label": "Watching a launch"
 },
 {
  "key": "space-f-b1-no-markings",
  "theme": "space",
  "label": "Helmet portrait",
  "pos": "50% 30%"
 },
 {
  "key": "space-c2-liftoff",
  "theme": "space",
  "label": "Liftoff"
 },
 {
  "key": "space-c3-lunar-base",
  "theme": "space",
  "label": "Lunar outpost"
 },
 {
  "key": "space-c4-mars-canyon",
  "theme": "space",
  "label": "Mars canyon"
 },
 {
  "key": "space-c5-deep-space",
  "theme": "space",
  "label": "Deep space"
 },
 {
  "key": "travel-a2-longtail",
  "theme": "travel",
  "label": "Longtail boat"
 },
 {
  "key": "travel-f-a3-train-empty",
  "theme": "travel",
  "label": "Train to the terraces",
  "then": "travel-f-a1-terraces-empty"
 },
 {
  "key": "travel-f-a1-terraces-empty",
  "theme": "travel",
  "label": "Rice terraces",
  "handoff": true
 },
 {
  "key": "travel-b3-night-market",
  "theme": "travel",
  "label": "Night market"
 },
 {
  "key": "travel-c1-kl-skyline",
  "theme": "travel",
  "label": "Kuala Lumpur"
 },
 {
  "key": "travel-c2-world-skyline",
  "theme": "travel",
  "label": "World landmarks"
 },
 {
  "key": "travel-f-c3b-monkeys-scaled",
  "theme": "travel",
  "label": "Jungle temple"
 },
 {
  "key": "travel-c4-cliff-village",
  "theme": "travel",
  "label": "Cliffside village"
 },
 {
  "key": "travel-c5-alpine-lake",
  "theme": "travel",
  "label": "Alpine lake"
 },
 {
  "key": "travel-d1-pov-plane-window",
  "theme": "travel",
  "label": "Plane window"
 }
];

/** Hero headline options from the comp review; option 3 (index 2) was chosen. */
export const HERO_COPY: { head: string; sub: string }[] = [
 {
  "head": "I build the tool, then help the change stick.",
  "sub": "Twenty years across UX, software and AI engineering, writing and video, aimed at one thing: solving real organizational problems in ways people actually adopt."
 },
 {
  "head": "Good ideas only count once people use them.",
  "sub": "I design and build software and AI tools for real organizational problems, then write, teach and make videos so the change takes hold."
 },
 {
  "head": "Technology, design, and storytelling, pointed at real problems.",
  "sub": "I bring engineering, UX, AI, writing, and media production together to turn creative ideas into tools organizations rely on, and habits that last."
 },
 {
  "head": "From first sketch to “this is just how we work now.”",
  "sub": "I combine UX, software and AI engineering with writing and video to solve real organizational problems, and to bring people along with the change."
 }
];
export const HERO_COPY_CHOSEN = 2;
export const HERO_KICKER = "Software & AI Engineering · UX · Digital Transformation · Writing & Video";
export const HERO_CREDS: string[] = ["20+ years experience","NASA Engineering Materials (EM04)","MS Modeling & Simulation"];

/** Blog cover art for the homepage notebook strip, keyed by post slug. */
export const POST_ART: Record<string, string> = {
 "malaysia-surprising-sanctuary": "/media/blog/b-malaysia.jpg",
 "building-mission-control": "/media/blog/b-mission.jpg",
 "travel-map-d3-geo": "/media/blog/b-travel.jpg",
 "hermes-agent-workflow": "/media/blog/b-workflow.jpg",
 "nasa-cost-estimator": "/media/card/p-nasa.jpg"
};
