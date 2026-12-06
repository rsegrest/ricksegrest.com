/* Text for the homepage's "What's new" section, which stands in for the blog strip until new posts are written
   (Rick, 2026-12-06): the two apps with their own websites, and the narrated video series. Draft wording is also on the
   Samba share (site-text-2026-12-06/) for Rick to edit. */

export interface AppCard {
  name: string;
  headline: string;
  text: string;
  img: string;
  alt: string;
  tape: string;
  tapeTone?: "teal";
  href: string;
  linkLabel: string;
  story?: { title: string; paragraphs: string[]; href: string };
}

export const APPS: AppCard[] = [
  {
    name: "BrainStormTracker",
    headline: "Master your mental monsoon.",
    text: "A local-first writing app, conceived from my own writing workflow. It works offline, so your writing stays on your device, with offline speech input, exports in multiple formats, and in-app feedback for ongoing improvement.",
    img: "/media/about/bst-sort.jpg",
    alt: "BrainStormTracker's Sort view: story notes on lined index cards",
    tape: "In public beta",
    href: "https://brainstormtracker.com",
    linkLabel: "Visit brainstormtracker.com",
  },
  {
    name: "Smiley Star Card",
    // Placeholder: the headline from smileystarcard.com, until Rick sends the alternate headline he wrote for this site.
    headline: "Show your child a path to success.",
    text: "It turns a paper behavior card into a shared daily feedback loop between parents and teachers. Built with Flutter and Firebase for iOS, Android, and the web, and used every day between home and school.",
    img: "/media/about/ssc-home-card.jpg",
    alt: "Smiley Star Card's Home Card: a child's morning routine rated with stars, faces, and triangles",
    tape: "In daily use",
    tapeTone: "teal",
    href: "https://smileystarcard.com",
    linkLabel: "Visit smileystarcard.com",
    story: {
      title: "Our story",
      href: "https://smileystarcard.com/#story",
      // From smileystarcard.com's "Our story" section (2026-12-06).
      paragraphs: [
        "My son is an amazing boy who happens to have special needs. Although he has Down Syndrome, he kept up with the rest of his class through third grade. However, when he started fourth grade, things got more difficult for him—he started changing classes, working with different teachers, and the course material started getting to be more difficult. He was starting to fail for the first time.",
        "This broke our hearts, and we started meeting with his teachers to come up with a plan. His behavior at school and at home was also getting to be more of a problem. Mainly, he was not listening to directions. We discovered that the main problem was that he was overwhelmed by all the changes. Because of this, he was not listening to his teachers (or to us), and was refusing to do his work. But he was capable of much more. His behavior was just getting in the way.",
        "At school we worked with the teachers and administrators to come up with a great system to address his behavior. He got a paper card with clear feedback on whether he was doing what he was expected to do, and following directions. It was simple but effective, and showed him red, yellow, and green colors and happy or sad faces to indicate whether he was on the path to success.",
        "This system helped tremendously at school, so we adopted it and expanded it to cover our behavior expectations for him at home: getting ready for school, eating at mealtime, going to bed, etc. So, I made a networked app that brought in the teachers’ criteria and feedback along with our own. Now we can all communicate with each other and track his progress in a single place.",
      ],
    },
  },
];

/** "What I do at work": borrowed from the resumé's summary, kept general (no employer details), like the videos. */
export const WORK_BLURB = [
  "At work, I'm a Subject Matter Expert in Digital Transformation and User Experience. I start by listening: stakeholder interviews and employees' own experiences show the true nature of a problem. Then I design and build the application, system, or tool that solves it, explain it in writing and sometimes video, and help people adopt it.",
  "These short narrated videos are part of that. Each one takes a problem that shows up in every large organization and walks through the problem, the evidence, the cost, a fix, and the ask.",
];

export interface Video { id: string; series: string; episode: number; title: string; beat: string; seconds: number; youtube?: string }

/* Posters: public/media/videos/<id>.jpg (frames from the latest cut, with the updated end card).
   Playback: set `youtube` to the video's id once uploaded, or build with VITE_LOCAL_VIDEOS=<url prefix> to play local
   MP4 files named <id>.mp4 (with <id>.vtt captions) from that prefix, as the LAN preview does. */
export const VIDEO_SERIES: { name: string; intro: string; videos: Video[] }[] = [
  {
    name: "Digital Transformation",
    intro: "Eight problems that keep coming back, and what to do about them.",
    videos: [
      { id: "pub01", series: "Digital Transformation", episode: 1, title: "Same Problems, Different Roadblocks", beat: "The everyday symptoms everyone recognizes", seconds: 206 },
      { id: "pub02", series: "Digital Transformation", episode: 2, title: "Islands", beat: "Copy and paste between two screens, and a spreadsheet bridging two systems", seconds: 157 },
      { id: "pub03", series: "Digital Transformation", episode: 3, title: "Status by Asking", beat: "A division chief drives across the site to get a status update", seconds: 127 },
      { id: "pub04", series: "Digital Transformation", episode: 4, title: "Knowledge", beat: "The answer exists, but only one person knows where, or nobody does", seconds: 171 },
      { id: "pub05", series: "Digital Transformation", episode: 5, title: "Tools", beat: "Three groups, three tools, all doing the same job differently", seconds: 153 },
      { id: "pub06", series: "Digital Transformation", episode: 6, title: "Things and Data", beat: "A sample, a tool, and a hard drive, each found by asking someone who remembers", seconds: 129 },
      { id: "pub07", series: "Digital Transformation", episode: 7, title: "Government Roadblocks", beat: "Small fixes take a year to deploy", seconds: 178 },
      { id: "pub08", series: "Digital Transformation", episode: 8, title: "How to Diagnose", beat: "Don't start with a tool; start with the process", seconds: 110 },
    ],
  },
  {
    name: "Using AI @ Work",
    intro: "How I use AI to keep up with the reading, and to make these videos.",
    videos: [
      { id: "pub09", series: "Using AI @ Work", episode: 1, title: "AI Knowledge Base", beat: "Thousands of documents, and no time to read them", seconds: 146 },
      { id: "pub10", series: "Using AI @ Work", episode: 2, title: "Making the Videos", beat: "Findings buried in long documents go unread", seconds: 132 },
    ],
  },
];
