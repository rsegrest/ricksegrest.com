# ricksegrest.com — site notes

Where everything lives, how to publish changes, and what’s left to look into. Last updated December 6, 2026, the day the cut-paper redesign went live.

## Where things live

- **Code:** this repository (github.com/rsegrest/ricksegrest.com). The `master` branch is the live site. The `cutpaper-redesign` branch is merged and can be deleted.
- **Hosting:** Vercel, project `ricksegrest-com` (Hobby plan). Every push to `master` deploys to ricksegrest.com within a minute or two. The domain already points to Vercel.
- **Local preview on the home network:** `npm run preview:lan` builds the site into the Samba share and serves it at https://rick-nuc.tail345202.ts.net:8643/site/ (it plays local copies of the videos, because that server blocks YouTube embeds).
- **Hero and card clips:** `public/media/clip/` (about 32 MB) ships with the site. Until December 6 it was in `.gitignore` (meant for separate video storage that was never set up), so the live hero showed only stills; new clips must be committed, not just copied in, or the live site won’t have them.
- **Text you edit:** homepage “What’s new” in `src/site/newsData.ts`; About page in `src/pages/AboutPage.tsx`; hero lines in `src/site/homeData.ts`. Drafts of both pages’ wording are on Samba in `site-text-2026-12-06/`.
- **Resumé:** the only file to edit is the master on Samba (`resume-review-2026-11-29/resume-v20261204/SegrestRickResume_v20261204_master.md`). The build makes the paper, Word, text, web, and LinkedIn versions and the site’s `public/resume.pdf`.
- **Blog:** only “Malaysia: My Surprising Sanctuary” is published, linked from the travel map at /globe/. The four older posts in `src/lib/blog/` aren’t listed, so their addresses show the 404 page.
- **Videos:** YouTube channel @ricksegrest, playlists “Digital Transformation” (PLNz9clW68HBU) and “Making AI Work” (PLCCUnidUlzRg). The video IDs are in `src/site/newsData.ts`. Upload files, thumbnails, captions, and the upload sheet are on Samba in `youtube-upload-2026-12-06/`.
- **Analytics:** one PostHog project (US region) for ricksegrest.com, brainstormtracker.com, and smileystarcard.com. ricksegrest.com uses a cookie and session replay; the two app sites are cookieless with no replay, to keep their privacy promises. The script’s source is `analytics/entry.ts`; `npm run build:analytics` writes `public/analytics.js`, which is copied unchanged to `cubcard/website/` and `rapid-writer-room/site/src/` (then deploy each app site: `npx wrangler deploy` in `cubcard/website`, `npm run deploy:site` in `rapid-writer-room`). Add `?analytics=debug` to any address to test it with logging.

## To investigate later: YouTube captions

All ten videos show only “English (auto-generated)” captions, not the `.srt` files made for them.

- **What was tried:** in YouTube Studio, each video’s **Languages** page (video language: English) → **Upload manual** → the matching `.srt`, “with timing.” Studio says “English subtitles updated,” but an hour later the public caption list still has only the automatic track, and **Edit subtitles** shows YouTube’s own text (straight apostrophes), not the uploaded file.
- **What’s known to be fine:** the ten `.srt` files are well formed (numbered cues, valid timings, no overlaps, UTF-8, no byte-order mark) and now use curly quotes. Titles, thumbnails, descriptions, playlists, and the Education category are all correct.
- **Ideas to try:**
  - Open **Edit subtitles**, and look for an upload option inside the editor (often a **⋮** menu → **Upload file** → **With timing**), then **Publish** from the editor.
  - Use the channel-wide **Subtitles** page in Studio’s left menu (not the video’s own page): choose the video, then **Add** or **Duplicate and edit**, and publish.
  - Check whether the upload landed under a different language label (for example “English (United States)”), which would make it a separate track to publish.
  - Try a `.vtt` copy of a caption file (the same captions are in the review folders as `.vtt`), or try from another browser, in case the new Studio page has a bug.
  - If one video works, repeat for the rest. After that, the automatic track can be unpublished so viewers get the exact captions by default.

## Other open items

- **PostHog:** check that the two app sites’ test visits (December 6, about 4:28 PM) appear, which confirms cookieless tracking is on. If heatmaps ask which pages to cover, add the three domains.
- **Smiley Star Card headline:** the homepage card still uses the headline from smileystarcard.com, “Show your child a path to success.” Left as is for now.
- **Old blog posts:** rewrite or delete the four older posts in `src/lib/blog/`.
- **Before the blog or gallery come back:** the `/blog` list and `/project/…` pages still use the previous dark style (and a few of their colored tags are below WCAG contrast). Comments and reactions on posts are also still to be built.
- **LinkedIn:** paste the updated About section from the resumé build (it now ends with a pointer to ricksegrest.com).
- **www:** www.ricksegrest.com shows the same site rather than redirecting to ricksegrest.com. A redirect, set in Vercel’s domain settings, would keep one address for search engines.
- **Leftover file:** `public/media/clip/hero/scuba-r-c2-shark.mp4` is unused and not in git. Delete it locally if it isn’t needed.
