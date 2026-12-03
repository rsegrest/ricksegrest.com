import { useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SHELVES } from "./content";
import { HOME_PROJECTS, type HomeProject } from "./homeData";
import { ICONS } from "./icons";
import { pub } from "./pub";

const fmtDate = (d: string) => { const [y, m] = d.split("-"); return new Date(+y, +m - 1).toLocaleString("en-US", { month: "short", year: "numeric" }); };
const reduce = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** A project card: still image, with its image-to-video clip playing on hover where one exists. */
function ProjectCard({ p }: { p: HomeProject }) {
  const draft = p.status !== "published";
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const on = () => { if (!p.clip || reduce) return; setLoaded(true); requestAnimationFrame(() => vid.current?.play().then(() => setPlaying(true)).catch(() => {})); };
  const off = () => { vid.current?.pause(); setPlaying(false); };
  return (
    <Link className="pp-card" to={`/project/${p.id}`} onMouseEnter={on} onMouseLeave={off} onFocus={on} onBlur={off}>
      <div className={`pp-media${playing ? " playing" : ""}`}>
        <img src={pub(p.image)} alt="" loading="lazy" />
        {p.clip && loaded && <video ref={vid} src={pub(p.clip)} muted loop playsInline aria-hidden="true" />}
        {p.clip && <span className="pp-moves" title="Moves on hover">{ICONS.play}</span>}
      </div>
      <div className="card-body">
        <span className="card-cat">{p.cat}{draft && <span className="draft-tag">Draft</span>}</span>
        <h3>{p.title}</h3>
        <p className="card-desc">{p.desc}</p>
        <p className="card-meta">
          {p.featured && <span className="feat">{ICONS.star} Featured</span>}
          <span>{fmtDate(p.date)}</span>
          <span>{p.tags.slice(0, 3).join(" · ")}</span>
        </p>
      </div>
    </Link>
  );
}

type Sort = "date" | "category" | "title";

/** Search, sort, category and tag filters (same rules as the live gallery), shown as shelves or a grid. */
export function Gallery() {
  const [params] = useSearchParams();
  const showDrafts = params.get("drafts") === "1";
  const projects = useMemo(() => HOME_PROJECTS.filter((p) => showDrafts || p.status === "published"), [showDrafts]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("date");
  const [cat, setCat] = useState<string | null>(null);
  const [tags, setTags] = useState<string[]>([]);
  const [view, setView] = useState<"shelves" | "grid">("shelves");

  const cats = useMemo(() => [...new Set(projects.map((p) => p.cat))].sort(), [projects]);
  const topTags = useMemo(() => {
    const m = new Map<string, number>();
    projects.forEach((p) => p.tags.forEach((t) => m.set(t, (m.get(t) || 0) + 1)));
    return [...m.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([t]) => t);
  }, [projects]);

  const list = useMemo(() => {
    let l = [...projects];
    const s = q.trim().toLowerCase();
    if (s) l = l.filter((p) => [p.title, p.desc, p.cat, ...p.tags].some((x) => x.toLowerCase().includes(s)));
    if (cat) l = l.filter((p) => p.cat === cat);
    if (tags.length) l = l.filter((p) => tags.every((t) => p.tags.includes(t)));
    const byDate = (a: HomeProject, b: HomeProject) => b.date.localeCompare(a.date);
    if (sort === "date") l.sort(byDate);
    if (sort === "title") l.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "category") l.sort((a, b) => a.cat.localeCompare(b.cat) || byDate(a, b));
    l.sort((a, b) => Number(b.featured) - Number(a.featured));
    return l;
  }, [projects, q, sort, cat, tags]);

  const filtered = !!(q || cat || tags.length);
  const toggleTag = (t: string) => setTags((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));

  if (!projects.length) {
    return (
      <section className="wrap" id="gallery" aria-label="Gallery">
        <div className="gal-head"><h2>Gallery</h2></div>
        <p className="empty">New projects are on their way. In the meantime, the <Link to="/resume">resumé</Link> has the full story.</p>
      </section>
    );
  }

  return (
    <>
      <div className="tb">
        <div className="wrap">
          <div className="tb-row">
            <label className="search">{ICONS.search}<input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects, tags, descriptions…" aria-label="Search projects" /></label>
            <div className="seg" role="group" aria-label="Sort">
              {([["date", "Newest"], ["category", "Category"], ["title", "A–Z"]] as [Sort, string][]).map(([k, l]) => (
                <button key={k} type="button" aria-pressed={sort === k} onClick={() => setSort(k)}>{l}</button>
              ))}
            </div>
            <div className="seg" role="group" aria-label="Layout">
              <button type="button" aria-pressed={view === "shelves"} onClick={() => setView("shelves")}>Shelves</button>
              <button type="button" aria-pressed={view === "grid"} onClick={() => setView("grid")}>Grid</button>
            </div>
          </div>
          <div className="filters">
            {cats.map((c) => <button key={c} type="button" className="pp-cat" aria-pressed={cat === c} onClick={() => setCat(cat === c ? null : c)}>{c}</button>)}
            <span className="sep" />
            {topTags.map((t) => <button key={t} type="button" className="pp-tag" aria-pressed={tags.includes(t)} onClick={() => toggleTag(t)}>#{t}</button>)}
            {filtered && <button type="button" className="clear" onClick={() => { setQ(""); setCat(null); setTags([]); }}>clear</button>}
          </div>
        </div>
      </div>

      <section className="wrap" id="gallery" aria-label="Gallery">
        <div className="gal-head"><h2>Gallery <small>{projects.length} {projects.length === 1 ? "project" : "projects"} · {cats.length} {cats.length === 1 ? "category" : "categories"}{showDrafts && " · showing drafts"}</small></h2></div>
        {list.length === 0 ? (
          <p className="empty">Nothing on the shelves for that. Try clearing a tag or the search.</p>
        ) : view === "grid" ? (
          <div className="gridview">{list.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
        ) : (
          SHELVES.map(([name, shelfCats]) => {
            const l = list.filter((p) => shelfCats.includes(p.cat));
            if (!l.length) return null;
            return (
              <div className="shelf" key={name}>
                <span className="shelf-label">{name}<b>{l.length}</b></span>
                <div className="row">{l.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
                <div className="plank" />
              </div>
            );
          })
        )}
      </section>
    </>
  );
}
