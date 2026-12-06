#!/usr/bin/env python3
"""Builds src/site/resumeData.json (the Resume page's content) from content/resume/SegrestRickResume_v<version>_web.md.

Run after any edit to the web Markdown:  python3 scripts/build-resume-web.py [path/to/..._web.md]
The page renders only what this produces, so the website and the Markdown can't drift apart. The _web.md file is itself
generated: its source is SegrestRickResume_v<version>_master.md in the resumé version folder on the Samba share, which
holds the paper and web versions side by side. ~/wiki-career/resume-drafts/build/build-resume.py --site splits the
master, copies _web.md here, and runs this script; don't edit content/resume/*_web.md by hand.
Layout notes in the Markdown ("[Role summary]", "(grid)", "(list)", "(collapsed list)") are read, never displayed.
Link flags, [words]{post=slug} and [words]{project=id}, become links to /blog/<slug> and /project/<id> once that post or
project is live (listed, not commented out, in SEED_BLOG or SEED_PROJECTS); until then the words show as plain text, and a
flag alone on its line is left out. The script lists the flags still waiting.
Requires pandoc (~/.local/bin/pandoc or on PATH).
"""
import datetime, glob, hashlib, json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "content/resume/SegrestRickResume_v20261204_web.md")
OUT = os.path.join(ROOT, "src/site/resumeData.json")
PANDOC = shutil.which("pandoc") or os.path.expanduser("~/.local/bin/pandoc")

def md(text):
    """Markdown fragment to HTML. Citations off, so "@vector-display" stays text."""
    text = text.strip()
    if not text:
        return ""
    r = subprocess.run([PANDOC, "-f", "markdown-citations", "-t", "html", "--wrap=none"], input=text, capture_output=True, text=True, check=True)
    return r.stdout.strip()

def inline(text):
    return re.sub(r"^<p>(.*)</p>$", r"\1", md(text), flags=re.S)

def slug(s, words=5):
    """Short, whole-word ids for links like /resume#<role>--<item>."""
    s = re.sub(r"<[^>]+>|\*|@", "", s).lower()
    parts = [w for w in re.split(r"[^a-z0-9]+", s) if w and w not in ("the", "a", "an", "of", "for", "and", "with")]
    return "-".join(parts[:words])

FLAG = re.compile(r"\[([^\[\]]*)\]\{(post|project)=[\"']?([\w-]+)[\"']?\}")
LIVE = {"post": ("src/lib/blog", "SEED_BLOG", "slug", "/blog/"), "project": ("src/lib/projects", "SEED_PROJECTS", "id", "/project/")}

def live(kind):
    """Slugs (posts) or ids (projects) currently on the site: the modules listed, outside comments, in the seed array."""
    folder, array, key, _ = LIVE[kind]
    code = re.sub(r"//.*", "", open(os.path.join(ROOT, folder, "index.ts"), encoding="utf-8").read())
    m = re.search(array + r"[^=]*=\s*\[(.*?)\]", code, re.S)
    names = set(re.findall(r"\w+", m.group(1))) if m else set()
    out = set()
    for f in glob.glob(os.path.join(ROOT, folder, "*.ts")):
        src = open(f, encoding="utf-8").read()
        name, val = re.search(r"export const (\w+)", src), re.search(key + r':\s*"([^"]+)"', src)
        if name and val and name.group(1) in names:
            out.add(val.group(1))
    return out

def resolve_links(text):
    ids = {k: live(k) for k in LIVE}
    waiting = []
    def link(m):
        words, kind, ref = m.groups()
        if ref in ids[kind]:
            route = LIVE[kind][3] + ref
            return f'[{words}]({route.lstrip("/")}){{data-route="{route}"}}'  # relative href also works under the LAN preview's /site/ base
        waiting.append(f"{kind} {ref}")
        return words
    def line(m):
        return FLAG.sub(link, m.group(0)) if m.group(3) in ids[m.group(2)] else (waiting.append(f"{m.group(2)} {m.group(3)}") or "")
    text = re.sub(rf"^[ \t]*(?:→[ \t]*)?{FLAG.pattern}[ \t]*$", line, text, flags=re.M)
    text = FLAG.sub(link, text)
    if waiting:
        print("link flags waiting for their post or project to go live (shown as plain text or hidden): " + ", ".join(sorted(set(waiting))))
    return text

raw = open(SRC, encoding="utf-8").read()
text = resolve_links(re.sub(r"\A<!--.*?-->\s*", "", raw, flags=re.S))
sections = {}
for part in re.split(r"^## ", text, flags=re.M)[1:]:
    head, _, body = part.partition("\n")
    sections[re.sub(r"\s*\(.*?\)\s*$", "", head).strip().lower()] = body.strip()

data = {"source": os.path.basename(SRC), "sha256": hashlib.sha256(raw.encode()).hexdigest()[:12],
        "built": datetime.datetime.now().strftime("%Y-%m-%d %H:%M")}
m = re.search(r"^\*\*Rick Segrest\*\* · (.+)$", text, re.M)
data["title"] = m.group(1).strip() if m else ""
data["summary"] = md(sections.get("summary", ""))

roles = []
for block in re.split(r"^### ", sections.get("experience", ""), flags=re.M)[1:]:
    head, _, body = block.partition("\n")
    org, _, place = head.partition(" — ")
    role = {"org": org.strip(), "place": place.strip(), "id": slug(org, 2), "title": "", "dates": "", "items": []}
    mm = re.search(r"^\*(.+?)\*\s*$", body, re.M)
    if mm:
        role["title"], _, role["dates"] = mm.group(1).rpartition(" · ")
    ms = re.search(r"^\[Role summary\]\s*(.+)$", body, re.M)
    role["summary"] = inline(ms.group(1)) if ms else ""
    mr = re.search(r"^\*\*Recognition \(list\):\*\*\s*(.+)$", body, re.M)
    role["recognition"] = [inline(x) for x in mr.group(1).split(" · ")] if mr else []
    body = re.sub(r"^\*\*Recognition \(list\):\*\*.*$", "", body, flags=re.M)
    for it in re.split(r"^#### ", body, flags=re.M)[1:]:
        h, _, d = it.partition("\n")
        ma = re.search(r"^\*\*Awards \(boxes\):\*\*\s*(.+)$", d, re.M)  # shown under the headline, without expanding
        d = re.sub(r"^\*\*Awards \(boxes\):\*\*.*$", "", d, flags=re.M)
        role["items"].append({"head": inline(h.strip()), "id": slug(h), "html": md(d),
                              "awards": [inline(x) for x in ma.group(1).split(" · ")] if ma else []})
    roles.append(role)
data["roles"] = roles

def bullets(sec):
    return [inline(re.sub(r"^\s*[-*]\s+", "", l)) for l in sec.split("\n") if re.match(r"^\s*[-*]\s+", l)]

def skill(b):
    m = re.match(r"<strong>(.*?):?</strong>:?\s*(.*)", b, re.S)
    return {"label": m.group(1), "text": m.group(2)} if m else {"label": "", "text": b}

data["skills"] = [skill(b) for b in bullets(sections.get("core knowledge & expertise", ""))]
data["education"] = bullets(sections.get("education", ""))
data["presentations"] = bullets(sections.get("presentations", ""))
data["publications"] = bullets(sections.get("publications", ""))

with open(OUT, "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False, indent=1)
    f.write("\n")
print(f"wrote {os.path.relpath(OUT, ROOT)}: {len(roles)} roles, {sum(len(r['items']) for r in roles)} expandable items, {len(data['skills'])} skill rows")
