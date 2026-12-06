/* Typographer's quotes (Rick's standing rule, 2026-12-06): real apostrophes (’) and curly quotes (“ ” ‘ ’), never
   the straight typewriter marks (' "), which read as foot and inch marks. Fraunces and Figtree both have the glyphs.
   Short strings in the source are written with curly marks directly. Markdown articles (blog posts, project pages) go
   through rehypeSmartQuotes, which converts text only, leaving code, preformatted text, and HTML attributes alone. */

/** Curl the straight quotes in a run of prose. `before` is the character just before the run, for context. */
export function smartQuotes(s: string, before = " "): string {
  let out = "";
  let prev = before;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    const next = s[i + 1] ?? " ";
    if (c === "'") {
      // An apostrophe after a letter or digit (it’s, Yars’), or before a year (’90s); otherwise an opening single quote.
      const opens = /[\s(\[{“‘—–-]/.test(prev) && !/\d/.test(next);
      out += opens ? "‘" : "’";
    } else if (c === '"') {
      out += /[\s(\[{‘—–-]/.test(prev) ? "“" : "”";
    } else {
      out += c;
    }
    prev = c;
  }
  return out;
}

type HastNode = { type: string; value?: string; tagName?: string; children?: HastNode[] };
const SKIP = new Set(["code", "pre", "kbd", "samp", "script", "style"]);

/** Rehype plugin: smart quotes in every text node outside code. Each text node sees the previous text's last character,
    so a quote right after inline markup (**bold**"…) still opens or closes correctly. */
export function rehypeSmartQuotes() {
  return (tree: HastNode) => {
    let last = " ";
    const walk = (node: HastNode) => {
      if (node.type === "element" && node.tagName && SKIP.has(node.tagName)) { last = "x"; return; }
      if (node.type === "text" && node.value) {
        node.value = smartQuotes(node.value, last);
        last = node.value[node.value.length - 1] ?? last;
        return;
      }
      if (node.type === "element" && /^(p|li|h[1-6]|figcaption|blockquote|td|th|dd|dt)$/.test(node.tagName ?? "")) last = " ";
      node.children?.forEach(walk);
    };
    walk(tree);
  };
}
