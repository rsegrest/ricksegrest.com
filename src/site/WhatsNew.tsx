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

function Player({ video, onClose }: { video: Video; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { ref.current?.showModal(); }, []);
  return (
    <dialog ref={ref} className="vplayer" onClose={onClose} onClick={(e) => e.target === ref.current && ref.current?.close()} aria-label={video.title}>
      <div className="vp-frame">
        {video.youtube && !LOCAL ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${video.youtube}?autoplay=1&rel=0&cc_load_policy=1`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" />
        ) : (
          <video controls autoPlay playsInline poster={pub(`/media/videos/${video.id}.jpg`)}>
            <source src={`${LOCAL}${video.id}.mp4`} type="video/mp4" />
            <track kind="captions" src={`${LOCAL}${video.id}.vtt`} srcLang="en" label="English" />
          </video>
        )}
      </div>
      <div className="vp-bar">
        <span><small>{video.series} · Episode {video.episode}</small><b>{video.title}</b></span>
        <button className="btn on-dark" onClick={() => ref.current?.close()}>Close</button>
      </div>
    </dialog>
  );
}

export function WhatsNew() {
  const [open, setOpen] = useState<Video | null>(null);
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
              <h3>{s.name} <span>{s.intro}</span><a className="vyt" href={s.playlist} target="_blank" rel="noreferrer">{ICONS.youtube} Watch on YouTube</a></h3>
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
                    ? <button className="vcard" key={v.id} onClick={() => setOpen(v)} aria-label={`Play ${v.title}, ${mmss(v.seconds)}`}>{inner}</button>
                    : <div className="vcard" key={v.id}>{inner}</div>;
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      {open && <Player video={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
