import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { CONTACT_HREF } from "@/site/content";
import { pub } from "@/site/pub";
import R from "@/site/resumeData.json";
import { useTorn } from "@/site/useTorn";

/* The Resumé page, rendered entirely from src/site/resumeData.json, which scripts/build-resume-web.py generates from
   content/resume/SegrestRickResume_v20261204_web.md. Overview first: each headline expands to its full description,
   and closing it leaves the reader in place. /resume#<role>--<item> opens that item directly; opening an item writes
   its link to the address bar so it can be shared. */

const html = (h: string) => ({ dangerouslySetInnerHTML: { __html: h } });

const Icon = {
  download: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>,
  mail: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3.5 7l8.5 6 8.5-6" /></svg>,
};

function Collapsed({ label, list }: { label: string; list: string[] }) {
  if (!list.length) return null;
  return (
    <details className="rw-more">
      <summary>{label} <small>{list.length}</small></summary>
      <ul>{list.map((x, i) => <li key={i} {...html(x)} />)}</ul>
    </details>
  );
}

export function ResumePage() {
  const band = useTorn<HTMLDivElement>("resume-band", ["top", "bottom"], 12);
  const sheet = useTorn<HTMLElement>("resume-sheet", ["top"], 10);
  const { hash } = useLocation();
  const root = useRef<HTMLDivElement>(null);
  const [allOpen, setAllOpen] = useState(false);
  const navigate = useNavigate();

  // Links to posts and projects in the generated HTML carry data-route; follow them inside the app, without a reload.
  const onLink = (e: React.MouseEvent) => {
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-route]");
    if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(a.dataset.route!);
  };

  const items = () => [...(root.current?.querySelectorAll<HTMLDetailsElement>(".rw-item") ?? [])];
  const sync = () => setAllOpen(items().length > 0 && items().every((d) => d.open));

  // Deep link: open the item named in the URL hash and bring it into view.
  useEffect(() => {
    const id = decodeURIComponent(hash.slice(1));
    if (!id) return;
    const el = document.getElementById(id);
    if (el instanceof HTMLDetailsElement) el.open = true;
    requestAnimationFrame(() => el?.scrollIntoView({ block: "start" }));
    sync();
  }, [hash]);

  const onToggle = (e: React.SyntheticEvent<HTMLDetailsElement>) => {
    const d = e.currentTarget;
    const url = window.location.pathname + window.location.search;
    if (d.open) window.history.replaceState(window.history.state, "", `${url}#${d.id}`);
    else if (window.location.hash === `#${d.id}`) window.history.replaceState(window.history.state, "", url);
    sync();
  };

  const toggleAll = () => {
    const open = !allOpen;
    items().forEach((d) => { d.open = open; });
    setAllOpen(open);
  };

  return (
    <>
      <section className="pagehead">
        <div className="band-wrap">
          <div className="band grain" ref={band}>
            <div className="wrap">
              <div><h1><em>Resumé</em></h1></div>
              <div><p className="lede">{R.title}</p></div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap" style={{ maxWidth: 1080 }} ref={root} onClick={onLink}>
        <div className="actions" style={{ marginTop: 30 }}>
          <a className="btn primary" href={pub("/resume.pdf")}>{Icon.download} Download PDF</a>
          <a className="btn on-dark" href={CONTACT_HREF}>{Icon.mail} Email me</a>
          <Link className="btn on-dark" to="/about">More about me</Link>
        </div>

        <div className="sheet-wrap">
          <article className="sheet rw-sheet grain" ref={sheet}>
            <div className="rw-summary" {...html(R.summary)} />

            <div className="rw-sec">
              <h2>Experience</h2>
              <button type="button" className="rw-toggle" aria-pressed={allOpen} onClick={toggleAll}>{allOpen ? "Collapse all" : "Expand all"}</button>
            </div>
            {R.roles.map((r) => (
              <section className="rw-role" id={r.id} key={r.id} aria-label={r.org}>
                <header className="rw-head">
                  <div><h3>{r.org}</h3><p className="rw-meta">{r.title}{r.place ? ` · ${r.place}` : ""}</p></div>
                  <p className="rw-dates">{r.dates}</p>
                </header>
                {r.summary && <p className="rw-sum" {...html(r.summary)} />}
                {r.items.length > 0 && (
                  <div className="rw-items">
                    {r.items.map((i) => (
                      <details className="rw-item" id={`${r.id}--${i.id}`} key={i.id} onToggle={onToggle}>
                        <summary>
                          <span className="rw-plus" aria-hidden="true" />
                          <span className="rw-head-text"><span {...html(i.head)} />
                            {i.awards.length > 0 && <span className="rw-item-awards">{i.awards.map((a, k) => <span className="award" key={k} {...html(a)} />)}</span>}
                          </span>
                        </summary>
                        <div className="rw-detail" {...html(i.html)} />
                      </details>
                    ))}
                  </div>
                )}
                {r.recognition.length > 0 && <div className="rw-awards">{r.recognition.map((a, k) => <span className="award" key={k} {...html(a)} />)}</div>}
              </section>
            ))}

            <div className="rw-sec"><h2>Core knowledge &amp; expertise</h2></div>
            {R.skills.map((s) => <div className="rw-skill" key={s.label}><b {...html(s.label)} /><span {...html(s.text)} /></div>)}

            <div className="rw-sec"><h2>Education</h2></div>
            <div className="rw-edu">{R.education.map((e, k) => <div key={k} {...html(e)} />)}</div>

            <Collapsed label="Presentations" list={R.presentations} />
            <Collapsed label="Publications" list={R.publications} />
          </article>
        </div>
      </div>
    </>
  );
}
