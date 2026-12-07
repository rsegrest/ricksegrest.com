/* Text for the homepage’s "What’s new" section, which stands in for the blog strip until new posts are written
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
    text: "A personal productivity app based on my own workflow, available for phones, tablets, web, Mac, Windows, and Linux.",
    img: "/media/about/bst-sort.jpg",
    alt: "BrainStormTracker’s Sort view: story notes on lined index cards",
    tape: "In public beta",
    href: "https://brainstormtracker.com",
    linkLabel: "Visit brainstormtracker.com",
  },
  {
    name: "Smiley Star Card",
    // Placeholder: the headline from smileystarcard.com, until Rick sends the alternate headline he wrote for this site.
    headline: "Show your child a path to success.",
    text: "Help your children form good behavior habits through consistency and feedback they can easily see with an app for parents and teachers that syncs between phones, tablets, and the web.",
    img: "/media/about/ssc-home-card.jpg",
    alt: "Smiley Star Card’s Home Card: a child’s morning routine rated with stars, faces, and triangles",
    tape: "In private beta",
    tapeTone: "teal",
    href: "https://smileystarcard.com",
    linkLabel: "Visit smileystarcard.com",
    story: {
      title: "The story behind the app",
      href: "https://smileystarcard.com/#story",
      // From smileystarcard.com’s "Our story" section (2026-12-06).
      paragraphs: [
        "My son is an amazing boy who happens to have special needs. Although he has Down Syndrome, he kept up with the rest of his class through third grade. However, when he started fourth grade, things got more difficult for him—he started changing classes, working with different teachers, and the course material started getting to be more difficult. He was starting to fail for the first time.",
        "This broke our hearts, and we started meeting with his teachers to come up with a plan. His behavior at school and at home was also getting to be more of a problem. Mainly, he was not listening to directions. We discovered that the main problem was that he was overwhelmed by all the changes. Because of this, he was not listening to his teachers (or to us), and was refusing to do his work. But he was capable of much more. His behavior was just getting in the way.",
        "At school we worked with the teachers and administrators to come up with a great system to address his behavior. He got a paper card with clear feedback on whether he was doing what he was expected to do, and following directions. It was simple but effective, and showed him red, yellow, and green colors and happy or sad faces to indicate whether he was on the path to success.",
        "This system helped tremendously at school, so we adopted it and expanded it to cover our behavior expectations for him at home: getting ready for school, eating at mealtime, going to bed, etc. So, I made a networked app that brought in the teachers’ criteria and feedback along with our own. Now we can all communicate with each other and track his progress in a single place.",
      ],
    },
  },
];

/** "What I do at work" (Rick’s wording, 2026-12-06). */
export const WORK_BLURB = [
  "I work on a NASA Digital Transformation team, bringing my experience with Software Engineering and User Experience. The videos below illustrate the work we do; each one takes a problem that shows up at NASA and many other large organizations, describing the problem, the evidence behind it, the cost, the fix, and how to address it.",
];

export interface Video { id: string; series: string; episode: number; title: string; beat: string; seconds: number; youtube?: string }

/* Posters: public/media/videos/<id>.jpg (frames from the latest cut, with the updated end card).
   Playback: YouTube (`youtube` id) on the live site. A build with VITE_LOCAL_VIDEOS=<url prefix> plays local MP4 files
   named <id>.mp4 (with <id>.vtt captions) from that prefix instead; the LAN preview does this because its server's
   cross-origin headers block outside iframes. */
export const VIDEO_SERIES: { name: string; intro: string; playlist: string; videos: Video[] }[] = [
  {
    name: "Digital Transformation",
    intro: "Taking advantage of modern technology to help organizations work",
    playlist: "https://www.youtube.com/playlist?list=PLNz9clW68HBU",
    videos: [
      { id: "pub01", series: "Digital Transformation", episode: 1, title: "Same Problems, Different Roadblocks", beat: "Everyday pain points that point to bigger problems", seconds: 206, youtube: "GouQs2mxGgM" },
      { id: "pub02", series: "Digital Transformation", episode: 2, title: "Islands", beat: "What prevents groups working toward the same mission from coordinating", seconds: 157, youtube: "A2wck5f2EtU" },
      { id: "pub03", series: "Digital Transformation", episode: 3, title: "Status by Asking", beat: "Why bad news travels slowly, and how to speed it up", seconds: 127, youtube: "m6qBPlDb2iw" },
      { id: "pub04", series: "Digital Transformation", episode: 4, title: "Knowledge", beat: "Searching for the one guy who knows the answer to your question", seconds: 171, youtube: "1RRDvmrg-rY" },
      { id: "pub05", series: "Digital Transformation", episode: 5, title: "Tools", beat: "Three groups, three tools, all doing the same job differently", seconds: 153, youtube: "-2bzi6zBg2g" },
      { id: "pub06", series: "Digital Transformation", episode: 6, title: "Things and Data", beat: "Why you can’t find the things you need to do your job", seconds: 129, youtube: "6XxzJ1svmd4" },
      { id: "pub07", series: "Digital Transformation", episode: 7, title: "Government Roadblocks", beat: "Small fixes take a year to deploy", seconds: 178, youtube: "0Iaecr1TxF0" },
      { id: "pub08", series: "Digital Transformation", episode: 8, title: "How to Diagnose", beat: "Don’t start with a tool; start with the process", seconds: 110, youtube: "U0MBy1u9zLY" },
    ],
  },
  {
    name: "Making AI Work",
    intro: "A team of experts at your command",
    playlist: "https://www.youtube.com/playlist?list=PLCCUnidUlzRg",
    videos: [
      { id: "pub09", series: "Making AI Work", episode: 1, title: "Building an AI Knowledge Base", beat: "What was it that you heard in a meeting six months ago? Ask your agent", seconds: 146, youtube: "x3zkUL3MsgU" },
      { id: "pub10", series: "Making AI Work", episode: 2, title: "Making These Videos", beat: "Make your message memorable", seconds: 132, youtube: "mISvf-udQfM" },
    ],
  },
];
