#!/bin/bash
# Regenerates files/portfolio-en.pdf and files/portfolio-ar.pdf from print.html
# using Google Chrome / Chromium in headless mode (macOS or Linux).
# Usage: bash tools/make-pdf.sh
# (On GitHub this runs automatically — see .github/workflows/pdf.yml)
set -euo pipefail

SITE="$(cd "$(dirname "$0")/.." && pwd)"

CHROME="${CHROME:-}"
if [ -z "$CHROME" ]; then
  for c in "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
           "/Applications/Chromium.app/Contents/MacOS/Chromium" \
           google-chrome google-chrome-stable chromium chromium-browser; do
    if [ -x "$c" ] || command -v "$c" >/dev/null 2>&1; then CHROME="$c"; break; fi
  done
fi
if [ -z "$CHROME" ]; then
  echo "Google Chrome not found. Open print.html in Chrome and press the 'Save as PDF' button instead." >&2
  exit 1
fi

EXTRA=()
[ "$(uname)" = "Linux" ] && EXTRA+=(--no-sandbox)

PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT

for lang in en ar; do
  out="$SITE/files/portfolio-$lang.pdf"
  "$CHROME" --headless=new --disable-gpu --no-pdf-header-footer ${EXTRA[@]+"${EXTRA[@]}"} \
    --virtual-time-budget=20000 --user-data-dir="$PROFILE" \
    --print-to-pdf="$out" "file://$SITE/print.html?lang=$lang" >/dev/null 2>&1
  [ -s "$out" ] || { echo "✗ failed to create $out" >&2; exit 1; }
  echo "✓ $out"
done
