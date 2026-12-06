import { useEffect, useRef, useState } from "react";
import { APPS, VIDEO_SERIES, WORK_BLURB, type Video } from "@/site/newsData";
import { pub } from "@/site/pub";
import { ICONS } from "@/site/icons";

/* Homepage "What’s new": the two apps, then "What I do at work" with the video series. Stands in for the blog strip
   (FEATURES.notebook) until new posts are written. Styles: the "what’s new" block in src/site/paper.css. */

const LOCAL = import.meta.env.VITE_LOCAL_VIDEOS as string | undefined;
const playable = (v: Video) => Boolean(v.youtube || LOCAL);
const mmss = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

const ext = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></svg>;
const play = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>;

/** What the player shows: one episode, or a whole series from `index` on ("Play All"). */
type Playing = { videos: Video[]; index: number; series?: { name: string; list: string } };

const listId = (url: string) => new URL(url).searchParams.get("list") ?? "";

function Player({ playing, onClose }: { playing: Playing; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(playing.index);
  useEffect(() => { ref.current?.showModal(); }, []);
  const video = playing.videos[index];
  const all = playing.series;
  // A whole series on YouTube plays as its playlist (YouTube moves from episode to episode). Local copies advance on "ended".
  const src = all
    ? `https://www.youtube-nocookie.com/embed/${video.youtube}?list=${all.list}&autoplay=1&rel=0&cc_load_policy=1`
    : `https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0&cc_load_policy=1`;
  const next = all && index < playing.videos.length - 1 ? () => setIndex(index + 1) : undefined;
  return (
    <dialog ref={ref} className="vplayer" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()} aria-label={all ? `${all.name}, all episodes` : video.title}>
      <div className="vp-frame">
        {video.youtube && !LOCAL ? (
          <iframe src={src} title={all ? all.name : video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
        ) : (
          <video key={video.id} controls autoPlay playsInline poster={pub(`/media/videos/${video.id}.jpg`)} onEnded={next}>
            <source src={`${LOCAL}${video.id}.mp4`} type="video/mp4" />
            <track kind="captions" src={`${LOCAL}${video.id}.vtt`} srcLang="en" label="English" />
          </video>
        )}
      </div>
      <div className="vp-bar">
        {all && video.youtube && !LOCAL
          ? <span><small>Playing all {playing.videos.length} episodes</small><b>{all.name}</b></span>
          : <span><small>{video.series} · Episode {video.episode}</small><b>{video.title}</b></span>}
        <button className="btn on-dark" onClick={() => ref.current?.close()}>Close</button>
      </div>
    </dialog>
  );
}

export function WhatsNew() {
  const [open, setOpen] = useState<Playing | null>(null);
  const [story, setStory] = useState(false);

  return (
    <section className="news" id="whats-new" aria-label="What’s new">
      <div className="wrap">
        <div className="ab-title"><h2>What’s new</h2></div>
        <div className="fun">
          {APPS.map((a) => (
            <article className="fun-card" key={a.name}>
              <div className="fun-art"><img src={pub(a.img)} alt={a.alt} loading="lazy" /></div>
              <div className="fun-body">
                <span className={`tape${a.tapeTone ? ` ${a.tapeTone}` : ""}`}>{a.tape}</span>
                <h3>{a.name}</h3>
                <p className="headline">{a.headline}</p>
                <p>{a.text}</p>
                {a.story && (
                  <div className={`story${story ? " open" : ""}`}>
                    <button className="story-toggle" aria-expanded={story} onClick={() => setStory(!story)}>{story ? "Hide the story" : "The story behind the app"}</button>
                    {story && <div className="story-text">{a.story.paragraphs.map((p, i) => <p key={i}>{p}</p>)}</div>}
                  </div>
                )}
                <div className="actions"><a className="btn" href={a.href}>{ext} {a.linkLabel}</a></div>
              </div>
            </article>
          ))}
        </div>

        <div className="work">
          <div className="ab-title"><h2>What I do at work</h2></div>
          <div className="work-blurb">{WORK_BLURB.map((p, i) => <p key={i}>{p}</p>)}</div>
          {VIDEO_SERIES.map((s) => (
            <div className="vseries" key={s.name}>
              <h3>{s.name} <span>{s.intro}</span><a className="vyt" href={`https://www.youtube.com/watch?v=${s.videos[0].youtube}&list=${listId(s.playlist)}`} target="_blank" rel="noreferrer">{ICONS.youtube} Watch on YouTube</a></h3>
              <div className="vgrid">
                {s.videos.map((v) => {
                  const inner = (
                    <>
                      <span className="vposter">
                        <img src={pub(`/media/videos/${v.id}.jpg`)} alt="" loading="lazy" />
                        {playable(v) ? <span className="vplay">{play}</span> : <span className="tape">Coming soon</span>}
                        <span className="vlen">{mmss(v.seconds)}</span>
                      </span>
                      <span className="vtext"><small>Episode {v.episode}</small><b>{v.title}</b><span>{v.beat}</span></span>
                    </>
                  );
                  return playable(v)
                    ? <button className="vcard" key={v.id} onClick={() => setOpen({ videos: s.videos, index: s.videos.indexOf(v) })} aria-label={`Play ${v.title}, ${mmss(v.seconds)}`}>{inner}</button>
                    : <div className="vcard" key={v.id}>{inner}</div>;
                })}
              </div>
              {s.videos.every(playable) && (
                <div className="vall">
                  <button className="btn primary" onClick={() => setOpen({ videos: s.videos, index: 0, series: { name: s.name, list: listId(s.playlist) } })}>{play} Play All</button>
                  <span>{s.videos.length} episodes · {mmss(s.videos.reduce((n, v) => n + v.seconds, 0))}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {open && <Player playing={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
