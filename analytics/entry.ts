/* Site analytics for ricksegrest.com, brainstormtracker.com, and smileystarcard.com (one PostHog project).
   Built by scripts/build-analytics.mjs into public/analytics.js; the same file is copied to the two app sites.

   What it records: page views (including in-page navigation), time on page (page leave), clicks (autocapture), and
   session recordings with every form input masked. Visitors who send Do Not Track are not tracked.
   It runs only on the three real domains, so previews and local builds don’t count as visits; add ?analytics=debug to
   any address to run it there with console logging. */
// The slim build plus only the extensions these sites use (page analytics and session replay), which keeps the script
// small; the session recorder itself loads from PostHog only when a recording starts.
import posthog from "posthog-js/dist/module.slim";
import { AnalyticsExtensions, SessionReplayExtensions } from "posthog-js/dist/extension-bundles";

// The project API key (starts with phc_). It is public by design: it can only send events, not read them.
// Never put a personal API key (phx_) here.
const KEY = "";
const HOST = "https://us.i.posthog.com";

const SITES = /(^|\.)(ricksegrest|brainstormtracker|smileystarcard)\.com$/;
const debug = new URLSearchParams(location.search).get("analytics") === "debug";

if (KEY && (SITES.test(location.hostname) || debug)) {
  posthog.init(KEY, {
    api_host: HOST,
    defaults: "2026-08-30",
    capture_pageview: "history_change",
    capture_pageleave: true,
    autocapture: true,
    person_profiles: "identified_only",
    respect_dnt: true,
    session_recording: { maskAllInputs: true },
    __extensionClasses: { ...AnalyticsExtensions, ...SessionReplayExtensions },
    debug,
    opt_out_useragent_filter: debug, // so a test browser isn’t dropped as a bot; real visits keep the bot filter
  });
  (window as unknown as { posthog: typeof posthog }).posthog = posthog;
} else if (debug) {
  console.info("[analytics] off:", KEY ? `not one of the site domains (${location.hostname})` : "no project key set yet");
}
