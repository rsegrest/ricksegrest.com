import { Link, NavLink, useLocation } from "react-router-dom";
import { CLOSE, EXT, FOOTER, navItems, type CloseAction } from "./content";
import { ICONS } from "./icons";
import { useTorn } from "./useTorn";
import { pub } from "./pub";

export function SiteNav() {
  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" to="/"><i aria-hidden="true" />Rick Segrest</Link>
        <nav className="links" aria-label="Main">
          {navItems().map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === "/"} className={({ isActive }) => (isActive ? "active" : undefined)}>{n.label}</NavLink>
          ))}
        </nav>
        <div className="ext">
          {EXT.map((e) => (
            <a key={e.key} href={e.internal ? pub(e.href) : e.href} title={e.label} aria-label={e.label} {...(e.internal ? {} : { target: "_blank", rel: "noreferrer" })}>{ICONS[e.key]}</a>
          ))}
        </div>
      </div>
    </header>
  );
}

function ActionLink({ a }: { a: CloseAction }) {
  const cls = `btn${a.primary ? " primary" : ""}`;
  if (a.href.endsWith(".pdf")) return <a className={cls} href={pub(a.href)}>{a.label}</a>;
  return a.href.startsWith("/") ? <Link className={cls} to={a.href}>{a.label}</Link> : <a className={cls} href={a.href}>{a.label}</a>;
}

/** The rust "Let's build something" card at the bottom of every page. The About page swaps its buttons
    (Email Me + Read my resumé) because the defaults point back at itself (Rick, 2026-11-29). */
export function ClosingCard() {
  const { pathname } = useLocation();
  const ref = useTorn<HTMLDivElement>("rustcard", ["top", "bottom"], 10);
  const actions: CloseAction[] = pathname.startsWith("/about") ? [CLOSE.actions[0], { label: "Read my resumé", href: "/resume" }] : CLOSE.actions;
  return (
    <section className="outro wrap" aria-label="Contact">
      <div className="rustcard-wrap">
        <div className="rustcard grain" ref={ref}>
          <h2>{CLOSE.heading}</h2>
          <div><p>{CLOSE.body}</p><div className="actions">{actions.map((a) => <ActionLink key={a.label} a={a} />)}</div></div>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return <footer className="foot wrap">{FOOTER}</footer>;
}
