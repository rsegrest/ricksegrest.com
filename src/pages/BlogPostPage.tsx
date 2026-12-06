import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { SEED_BLOG } from "@/lib/blog";
import { FEATURES } from "@/site/content";
import { pub } from "@/site/pub";
import { useTorn } from "@/site/useTorn";
import { rehypeSmartQuotes } from "@/site/typography";

/* A blog post in the cut-paper style (comp-c2-pages.html, viewPost): page band with the title, then the article on a
   torn paper sheet. While the blog is hidden (FEATURES.blog = false), the back link goes to the travel map for travel
   posts (that’s where readers find them) and to the gallery otherwise. Styles: the "blog post" block in paper.css. */

const longDate = (d: string) => { const [y, m, day] = d.split("-").map(Number); return new Date(y, m - 1, day || 1).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }); };

const Icon = {
  back: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>,
  folder: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>,
  cal: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>,
  clock: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
};

/** Post images are written as /images/…; resolve them against the site’s base so they also work in the LAN preview. */
const withBase = (md: string) => md.replace(/(src|poster)="\/(?!\/)/g, `$1="${pub("/")}`);

export function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = SEED_BLOG.find((p) => p.slug === slug);
  const band = useTorn<HTMLDivElement>(`post-band-${slug}`, ["top", "bottom"], 12);
  const sheet = useTorn<HTMLElement>(`post-sheet-${slug}`, ["top"], 10);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const close = useCallback(() => setLightbox(null), []);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", onKey); };
  }, [lightbox, close]);

  if (!post) return <NotFoundPage kind="post" id={slug ?? ""} />;

  const back = FEATURES.blog
    ? <Link className="back" to="/blog">{Icon.back} All posts</Link>
    : post.category === "Travel"
      ? <a className="back" href={pub("/globe/")}>{Icon.back} Back to the travel map</a>
      : <Link className="back" to="/">{Icon.back} Back to the home page</Link>;

  return (
    <div className="post-page">
      <section className="pagehead">
        <div className="band-wrap">
          <div className="band grain" ref={band}>
            <div className="wrap">
              <div><p className="eyebrow">{post.category}</p><h1>{post.title}</h1></div>
              <div><p className="lede">{post.description}</p></div>
            </div>
          </div>
        </div>
      </section>

      <div className="wrap narrow">
        {back}
        <div className="sheet-wrap">
          <article className="sheet grain" ref={sheet}>
            <div className="prose" onClick={(e) => { const t = e.target as HTMLElement; if (t.tagName === "IMG") setLightbox((t as HTMLImageElement).src); }}>
              <div className="meta">
                <span>{Icon.folder}{post.category}</span>
                <span>{Icon.cal}{longDate(post.date)}</span>
                {post.readingTime && <span>{Icon.clock}{post.readingTime} min read</span>}
              </div>
              <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, rehypeSmartQuotes]}>{withBase(post.article)}</ReactMarkdown>
            </div>
            <div className="sheet-foot">
              {post.tags.length > 0 && <div className="chips">{post.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>}
              <p>Written by Rick Segrest in Huntsville, Alabama. <Link to="/about">More about me</Link>.</p>
            </div>
          </article>
        </div>
      </div>

      {lightbox && (
        <div className="lightbox" onClick={close} role="dialog" aria-label="Photo">
          <button className="btn on-dark" onClick={close} aria-label="Close">Close</button>
          <img src={lightbox} alt="" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </div>
  );
}
