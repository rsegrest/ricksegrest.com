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
  { img: "family.jpg", title: "Family", text: "The most important people I work for", alt: "Cut-paper scene of Rick's family in front of the Eiffel Tower" },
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
                <p className="eyebrow" style={{ marginTop: 14 }}>Digital Transformation &amp; UX · Software Engineering · Huntsville, Alabama</p>
              </div>
              <div>
                <p className="lede">I design and build applications, typically ones I conceive myself after finding a problem no existing tool solves.</p>
                <p className="sub">At work, that means NASA engineering teams. The rest of this page is about the rest of my life, where the same habit shows up in apps for my own family and my own work.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap narrow">
        <div className="sheet-wrap">
          <article className="sheet grain" ref={sheet}>
            <div className="ab-prose">
              <p className="ab-big">By day, I'm a Subject Matter Expert on the Digital Transformation Team of NASA's Materials &amp; Processes directorate. I start by listening: stakeholder interviews and employees' own experiences show the true nature of a problem.</p>
              <p>Then I design and build the application, system, or tool that solves it, explain it in writing and sometimes video, and help people adopt it. Twenty-plus years of multilayered and full-stack engineering in Python, JavaScript/TypeScript, SQL, C#, and Java came first; now AI coding agents speed up my work, used with the same rigor of testing, verification, and review.</p>
              <p>I earned a BFA in Visual Communication before my computer science degrees, and I still care how things look. When something at home needs fixing, I usually end up building an app for it, like the two below.</p>
              <p className="ab-cta"><Link className="btn primary" to="/resume">{Icon.arrow} Read my resumé</Link><span>The work history, projects, and skills are all there.</span></p>
            </div>
          </article>
        </div>
      </div>

      <section className="wrap ab-sec" aria-label="Fun projects">
        <div className="ab-title"><h2>Fun projects</h2></div>
        <p className="ab-intro">Things I've built for myself and my family, on my own time.</p>
        <div className="fun">
          <article className="fun-card">
            <div className="fun-art"><img src={pub("/media/about/bst-map.jpg")} alt="BrainStormTracker's card map: story notes on index cards, linked by threads" /></div>
            <div className="fun-body">
              <span className="tape">In public beta</span>
              <h3>BrainStormTracker</h3>
              <p>Conceived from my own writing workflow: a local-first writing app that works offline (your writing stays on your device), with offline speech input, exports in multiple formats, and in-app user feedback for ongoing improvement. It went from first commit to public beta in about a week.</p>
              <div className="chips"><span className="chip">Desktop</span><span className="chip">iPhone</span><span className="chip">iPad</span></div>
              <div className="actions"><a className="btn" href="https://brainstormtracker.com">{Icon.ext} Try the beta</a></div>
            </div>
          </article>
          <article className="fun-card">
            <div className="fun-art"><img src={pub("/media/about/ssc-home-card.jpg")} alt="Smiley Star Card's Home Card: a child's morning routine rated with stars, faces, and triangles" /></div>
            <div className="fun-body">
              <span className="tape teal">In daily use</span>
              <h3>Smiley Star Card</h3>
              <p>Conceived to meet a need in my own family: it turns paper behavior cards into a shared daily feedback loop between parents and teachers. Built with Flutter and Firebase for iOS, Android, and the web, synced across devices, and used every day between home and school.</p>
              <div className="chips"><span className="chip">iOS</span><span className="chip">Android</span><span className="chip">Web</span><span className="chip">Flutter</span><span className="chip">Firebase</span></div>
            </div>
          </article>
        </div>
      </section>

      <section className="wrap ab-sec" aria-label="Off the clock">
        <div className="ab-title"><h2>Off the clock</h2></div>
        <p className="ab-intro">When I'm not building tools for NASA, I'm reading, writing, exploring, learning by building projects, tinkering with AI, or spending time with my family.</p>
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
