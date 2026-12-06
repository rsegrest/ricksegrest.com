import { Link } from "react-router-dom";
import { useTorn } from "@/site/useTorn";

/* The 404 page from the comps (comp-c2-pages.html, viewNotFound): a torn scrap of paper, tilted on the table. Used for
   unknown addresses and for a post or project id that doesn’t exist. Styles: the "404" block in src/site/paper.css. */
export function NotFoundPage({ kind = "page", id = "" }: { kind?: "page" | "post" | "project"; id?: string }) {
  const scrap = useTorn<HTMLDivElement>("not-found", ["top", "bottom"], 8);
  return (
    <section className="nf wrap">
      <div className="scrap grain" ref={scrap}>
        <h1>404</h1>
        <h2>This page blew off the table.</h2>
        <p>{kind === "page" ? "There’s nothing at this address." : `The ${kind} “${id}” doesn’t exist.`}</p>
        <div className="actions" style={{ justifyContent: "center" }}>
          <Link className="btn primary" to="/">← Back to the home page</Link>
        </div>
      </div>
    </section>
  );
}
