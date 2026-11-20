#!/usr/bin/env bash
# Verify the exported site actually serves: start serve.js on a free port,
# fetch the real pages, and fail if any of them is missing, empty or shadowed.
# Used as the `verify` step of .ai/cezar/workflows/fix-and-verify.yaml.
set -uo pipefail

ROOT=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/../.." && pwd) || exit 1
cd "$ROOT" || exit 1

tmp=$(mktemp -d) || exit 1
pid=""
passed=0
failed=0

cleanup() {
  if [ -n "$pid" ] && kill -0 "$pid" 2>/dev/null; then
    kill "$pid" 2>/dev/null
    for _ in $(seq 1 30); do kill -0 "$pid" 2>/dev/null || break; sleep 0.1; done
    kill -9 "$pid" 2>/dev/null
  fi
  wait "$pid" 2>/dev/null
  rm -rf "$tmp"
}
trap cleanup EXIT INT TERM

pass() { passed=$((passed + 1)); printf '  ok    %s\n' "$1"; }
fail() { failed=$((failed + 1)); printf '  FAIL  %s\n' "$1"; }

# Start on port 0 so a busy port can never make this check flaky.
# --no-spa keeps 404s honest: with SPA fallback every bad path returns index.html + 200.
node serve.js -p 0 -q --no-spa >"$tmp/server.log" 2>&1 &
pid=$!

for _ in $(seq 1 100); do
  grep -q '^http://' "$tmp/server.log" 2>/dev/null && break
  if ! kill -0 "$pid" 2>/dev/null; then
    echo "FAIL: serve.js exited before listening:"
    sed 's/^/  /' "$tmp/server.log"
    exit 1
  fi
  sleep 0.1
done

base=$(grep -m1 '^http://' "$tmp/server.log" | tr -d '\r')
if [ -z "${base:-}" ]; then
  echo "FAIL: serve.js never printed a URL"
  sed 's/^/  /' "$tmp/server.log"
  exit 1
fi
echo "Serving $ROOT at $base"

# status_only <path> <expected code>
status_only() {
  local code
  code=$(curl -sS --max-time 10 -o /dev/null -w '%{http_code}' "$base$1" 2>/dev/null)
  if [ "$code" = "$2" ]; then pass "$1 -> $code"; else fail "$1 -> ${code:-no response} (expected $2)"; fi
}

# page <path> — must be 200, non-trivial, and real HTML
page() {
  local code size
  code=$(curl -sS --max-time 10 -o "$tmp/body" -w '%{http_code}' "$base$1" 2>/dev/null)
  size=$(wc -c <"$tmp/body" 2>/dev/null | tr -d ' ')
  if [ "$code" != "200" ]; then
    fail "$1 -> ${code:-no response} (expected 200)"
  elif [ "${size:-0}" -lt 200 ]; then
    fail "$1 -> 200 but only ${size:-0} bytes"
  elif ! grep -qi '<html' "$tmp/body"; then
    fail "$1 -> 200 but no <html> in the response"
  else
    pass "$1 -> 200, ${size} bytes"
  fi
}

# 1. The home page.
page /

# 2. Every page committed in the baseline must still be served. Deleting a page is
#    allowed, but it has to be a deliberate change — commit it, or this gate stays red.
baseline=$(git ls-tree -r --name-only HEAD -- subpages 2>/dev/null | grep '\.html$' || true)
if [ -z "$baseline" ]; then
  echo "  note  no committed baseline for subpages/ (fresh export?) — checking files on disk only"
fi

if [ -n "$baseline" ]; then
  while IFS= read -r file; do
    [ -z "$file" ] && continue
    if [ -f "$file" ]; then page "/$file"; else fail "$file was removed (commit the deletion if that is intentional)"; fi
  done <<<"$baseline"
fi

# 3. Pages added in this task (not in the baseline) must serve too.
shopt -s nullglob
for file in subpages/*.html; do
  if [ -n "$baseline" ] && printf '%s\n' "$baseline" | grep -qxF "$file"; then continue; fi
  page "/$file"
done

if [ -z "$baseline" ] && [ ! -f index.html ]; then
  fail "index.html is missing"
fi

# 4. Stylesheets referenced by index.html must resolve, not 404.
css_refs=$(grep -oE 'href="[^"]+\.css[^"]*"' index.html 2>/dev/null | sed -E 's/^href="//; s/"[[:space:]]*$//; s/[?#].*$//' | sort -u | head -5)
if [ -z "$css_refs" ]; then
  echo "  note  no stylesheet links found in index.html"
else
  while IFS= read -r href; do
    [ -z "$href" ] && continue
    case "$href" in http*) continue ;; esac
    case "$href" in /*) target="$href" ;; *) target="/$href" ;; esac
    code=$(curl -sS --max-time 10 -o "$tmp/css" -w '%{http_code}' "$base$target" 2>/dev/null)
    size=$(wc -c <"$tmp/css" 2>/dev/null | tr -d ' ')
    if [ "$code" = "200" ] && [ "${size:-0}" -gt 0 ]; then
      pass "$target -> 200, ${size} bytes"
    else
      fail "$target -> ${code:-no response} (stylesheet missing or empty)"
    fi
  done <<<"$css_refs"
fi

# 5. The server must not answer a bogus path with a page.
status_only /__verify_missing_page__ 404

echo
if [ "$failed" -gt 0 ]; then
  echo "FAILED: $failed check(s) failed, $passed passed."
  exit 1
fi
echo "PASSED: all $passed checks passed."
