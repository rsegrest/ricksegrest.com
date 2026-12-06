#!/usr/bin/env bash
# LAN preview only: copy the latest cut of each video (the review-*-branding folders, with the updated end card) and its
# captions into the preview build, named <id>.mp4 / <id>.vtt. Production plays them from YouTube or other hosting
# (see src/site/newsData.ts), so these never go into git.
set -euo pipefail
SRC=/var/samba/public-series-video
OUT=/var/samba/cutpaper-site-comps-2026-11-25/site/media/videos-local
mkdir -p "$OUT"
for d in "$SRC"/pub??; do
  id=$(basename "$d")
  mp4=$(ls "$d"/review-*-branding/*.mp4 2>/dev/null | grep -v '/\._' | sort -V | tail -1)
  [ -n "$mp4" ] || { echo "no branded cut for $id" >&2; continue; }
  cp -u "$mp4" "$OUT/$id.mp4"; cp -u "${mp4%.mp4}.vtt" "$OUT/$id.vtt"
done
echo "videos copied to $OUT"
