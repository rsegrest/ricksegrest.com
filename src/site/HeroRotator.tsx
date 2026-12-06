import { useEffect, useRef, useState } from "react";
import { HERO_SCENES, type HeroScene } from "./homeData";
import { pub } from "./pub";

const LAST_KEY = "hero-last";
const store = {
  get: (k: string) => { try { return localStorage.getItem(k); } catch { return null; } },
  set: (k: string, v: string) => { try { localStorage.setItem(k, v); } catch { /* private mode etc. */ } },
};

/**
 * The homepage hero: a cut-paper scene picked at random on each load (never the same one twice in a row).
 * Two stacked <video>s crossfade; a scene with `then` plays once and hands off to the scene it leads to
 * (train → terraces). Reduced motion: the still poster only, nothing plays.
 */
export function HeroRotator() {
  const pool = HERO_SCENES.filter((s) => !s.handoff);
  const calm = typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const vids = [useRef<HTMLVideoElement>(null), useRef<HTMLVideoElement>(null)];
  const [front, setFront] = useState(0);
  const frontRef = useRef(0);

  useEffect(() => {
    const last = store.get(LAST_KEY);
    const choices = pool.length > 1 ? pool.filter((s) => s.key !== last) : pool;
    show(choices[Math.floor(Math.random() * choices.length)], false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function show(sc: HeroScene, fade: boolean) {
    const idx = fade ? 1 - frontRef.current : frontRef.current;
    const v = vids[idx].current;
    if (!v) return;
    v.poster = pub(`/media/hero/${sc.key}.jpg`);
    v.style.objectPosition = sc.pos || "";
    v.loop = !sc.then;
    v.src = pub(`/media/clip/hero/${sc.key}.mp4`);
    v.onended = sc.then ? () => { const n = HERO_SCENES.find((x) => x.key === sc.then); if (n) show(n, true); } : null;
    const swap = () => {
      if (fade) { frontRef.current = idx; setFront(idx); const old = vids[1 - idx].current; setTimeout(() => old?.pause(), 1500); }
      else setFront(idx);
    };
    store.set(LAST_KEY, sc.key);
    if (calm) { v.load(); swap(); return; }
    v.addEventListener("playing", swap, { once: true });
    v.play().catch(swap);
  }

  return (
    <div className="screen">
      {vids.map((r, i) => <video key={i} ref={r} className={front === i ? "on" : undefined} muted playsInline preload="auto" aria-hidden="true" />)}
    </div>
  );
}
