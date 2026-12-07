import { Link } from "react-router-dom";
import { pub } from "@/site/pub";
import { useTorn } from "@/site/useTorn";

/* The About page, in the cut-paper style of the rest of the site (comp-c2-pages.html#about). The work paragraphs and
   the project write-ups follow the resumé (SegrestRickResume_v20261204_master.md): its summary and its Independent
   Software & AI Projects section. Styles: the "about" block in src/site/paper.css, all scoped to .about-page. */

const Icon = {
  arrow: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>,
  ext: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>,
  github: <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z" /></svg>,
};

const SNAPS = [
  { img: "scuba-reef.jpg", title: "Scuba", text: "Exploring alien worlds in zero gravity" },
  { img: "travel-train.jpg", title: "Travel", text: "Broadening my horizons", href: "/globe" },
  { img: "space-earthrise.jpg", title: "Space", text: "A journey from Space Camper to NASA contractor" },
  { img: "family.jpg", title: "Family", text: "The most important people I work for", alt: "Cut-paper scene of Rick’s family in front of the Eiffel Tower" },
];

export function AboutPage() {
  const band = useTorn<HTMLDivElement>("about-band", ["top", "bottom"], 12);
  const sheet = useTorn<HTMLElement>("about-sheet", ["top"], 10);

  return (
    <div className="about-page">
      <section className="pagehead">
        <div className="band-wrap">
          <div className="band ab-band grain" ref={band}>
            <div className="wrap">
              <div className="portrait"><img src={pub("/media/about/rick-portrait.jpg")} alt="Cut-paper portrait of Rick Segrest" /></div>
              <div>
                <h1>About <em>me</em></h1>
                <p className="eyebrow" style={{ marginTop: 14 }}>Digital Transformation · User Experience · Software Engineering · Huntsville, Alabama</p>
              </div>
              <div>
                <p className="lede">I bring technology to task.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap narrow">
        <div className="sheet-wrap">
          <article className="sheet grain" ref={sheet}>
            <div className="ab-prose">
              <p className="ab-big">I’m now working with the Digital Transformation Team of NASA’s Materials &amp; Processes directorate as a Subject Matter Expert. I start by listening: stakeholder interviews and employees’ own experiences show the true nature of a problem.</p>
              <p>Then I design and build the application, system, or tool that solves it, explain it in writing and sometimes video, and help people adopt it. Twenty-plus years of multilayered and full-stack engineering in Python, JavaScript/TypeScript, SQL, C#, and Java came first; now AI coding agents speed up my work, used with the same rigor of testing, verification, and review.</p>
              <p>Before getting a degree in CS and a Master’s in Modeling &amp; Simulation, I originally graduated with a BFA in Graphic Design, so I like things that look good and function well. When I have a problem at work or at home, I think about how I might apply technology, as I did with the two apps below.</p>
              <p className="ab-cta"><Link className="btn primary" to="/resume">{Icon.arrow} Read my resumé</Link><span>The work history, projects, and skills are all there.</span></p>
            </div>
          </article>
        </div>
      </div>

      <section className="wrap ab-sec" aria-label="Projects at home">
        <div className="ab-title"><h2>Projects at home</h2></div>
        <p className="ab-intro">Things I’ve built for myself and my family, in my free time.</p>
        <div className="fun">
          <article className="fun-card">
            <div className="fun-art"><img src={pub("/media/about/bst-sort.jpg")} alt="BrainStormTracker’s Sort view: story notes on lined index cards" /></div>
            <div className="fun-body">
              <span className="tape">In public beta</span>
              <h3>BrainStormTracker</h3>
              <p>Based on my own writing workflow, BrainStormTracker captures your stream of consciousness, letting you edit, sort, and combine your thoughts after you get them down.</p>
              <p>The app can work completely offline, including speech recognition with a local AI model. It supports exporting your writing in multiple formats, and allows in-app user feedback for me to find continuous improvements.</p>
              <div className="chips"><span className="chip">Desktop</span><span className="chip">iPhone</span><span className="chip">iPad</span></div>
              <div className="actions"><a className="btn" href="https://brainstormtracker.com">{Icon.ext} Visit brainstormtracker.com</a></div>
            </div>
          </article>
          <article className="fun-card">
            <div className="fun-art"><img src={pub("/media/about/ssc-home-card.jpg")} alt="Smiley Star Card’s Home Card: a child’s morning routine rated with stars, faces, and triangles" /></div>
            <div className="fun-body">
              <span className="tape teal">In private beta</span>
              <h3>Smiley Star Card</h3>
              <p>Created to meet my own son’s needs, it shows him and us how he is succeeding and where he is falling short, syncing behavior cards with a shared daily feedback loop between parents and teachers. Built to be cross-platform with Flutter and Firebase, there are versions for iPhone, iPad, Android, and the web, synced across all devices on the same account, to be used every day between home and school.</p>
              <div className="chips"><span className="chip">iOS</span><span className="chip">Android</span><span className="chip">Web</span><span className="chip">Flutter</span><span className="chip">Firebase</span></div>
              <div className="actions"><a className="btn" href="https://smileystarcard.com">{Icon.ext} Visit smileystarcard.com</a></div>
            </div>
          </article>
        </div>
      </section>

      <section className="wrap ab-sec" aria-label="Off the clock">
        <div className="ab-title"><h2>Off the clock</h2></div>
        <p className="ab-intro">When I’m not working or experimenting, I like to read, travel, and spend time with my family.</p>
        <div className="offclock">
          {SNAPS.map((s) => {
            const body = <><img src={pub(`/media/about/${s.img}`)} alt={s.alt ?? ""} /><b>{s.title}</b><span>{s.text}</span></>;
            return s.href ? <a className="snap" key={s.title} href={pub(s.href)}>{body}</a> : <div className="snap" key={s.title}>{body}</div>;
          })}
        </div>
        <div className="actions" style={{ marginTop: 44, justifyContent: "center" }}>
          <a className="btn on-dark" href="https://github.com/rsegrest" target="_blank" rel="noreferrer">{Icon.github} GitHub</a>
        </div>
      </section>
    </div>
  );
}
