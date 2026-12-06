import { Link } from "react-router-dom";
import { SEED_BLOG } from "@/lib/blog";
import { FEATURES, HERO_ACTIONS, heroActions } from "@/site/content";
import { Gallery } from "@/site/Gallery";
import { HeroRotator } from "@/site/HeroRotator";
import { HERO_COPY, HERO_COPY_CHOSEN, HERO_CREDS, HERO_KICKER, POST_ART } from "@/site/homeData";
import { useTorn } from "@/site/useTorn";
import { WhatsNew } from "@/site/WhatsNew";
import { pub } from "@/site/pub";

const fmtDate = (d: string) => { const [y, m] = d.split("-"); return new Date(+y, +m - 1).toLocaleString("en-US", { month: "short", year: "numeric" }); };

function HeroAction({ a }: { a: (typeof HERO_ACTIONS)[number] }) {
  const cls = `btn${a.primary ? " primary" : ""}`;
  return a.href.startsWith("/") ? <Link className={cls} to={a.href}>{a.label}</Link> : <a className={cls} href={a.href}>{a.label}</a>;
}

/** "From the notebook": the newest published posts. With one or two posts it’s a single large card; with three or
    more, a lead post plus side posts (the comp layout). */
function NotebookStrip() {
  const posts = SEED_BLOG.filter((p) => p.published).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  if (!posts.length) return null;
  const single = posts.length < 3;
  return (
    <section className="notebook" aria-label="From the blog">
      <div className="wrap">
        <div className="nb-head"><h2>From the notebook</h2><Link to="/blog">All posts →</Link></div>
        <div className={`posts${single ? " single" : ""}`}>
          {(single ? posts.slice(0, 1) : posts).map((p, i) => (
            <Link key={p.slug} className={`post ${i === 0 ? "lead" : i < 3 ? "side" : ""}`} to={`/blog/${p.slug}`}>
              {POST_ART[p.slug] && <img src={pub(POST_ART[p.slug])} alt="" loading="lazy" />}
              <div><small>{p.category} · {fmtDate(p.date)}</small><h3>{p.title}</h3><p>{p.description}</p></div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  const band = useTorn<HTMLDivElement>("hero-band", ["top", "bottom"], 14);
  const copy = HERO_COPY[HERO_COPY_CHOSEN];
  return (
    <>
      <section className="hero" aria-label="Introduction">
        <HeroRotator />
        <div className="band-wrap">
          <div className="band grain" ref={band}>
            <div className="wrap">
              <div><h1><em style={{ marginRight: ".1em" }}>Rick</em> Segrest</h1><p className="kicker">{HERO_KICKER}</p></div>
              <div>
                <p className="sentence">{copy.head}</p>
                <p className="sub">{copy.sub}</p>
                <div className="actions">{heroActions().map((a) => <HeroAction key={a.label} a={a} />)}</div>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap"><p className="creds">{HERO_CREDS.map((c) => <span key={c}>{c}</span>)}</p></div>
      </section>
      {!FEATURES.notebook && <WhatsNew />}
      <Gallery />
      {FEATURES.notebook && <NotebookStrip />}
    </>
  );
}
