#!/usr/bin/env bash
# Verify the site of record: build the Astro site, preview dist/ on a free
# port, and fail if a real page, its build marker or a stylesheet is missing,
# or if a bogus path is served. Used as the `verify` step of
# .ai/cezar/workflows/fix-and-verify.yaml.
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
    for _ in $(seq 1 50); do kill -0 "$pid" 2>/dev/null || break; sleep 0.1; done
    kill -9 "$pid" 2>/dev/null
  fi
  wait "$pid" 2>/dev/null
  rm -rf "$tmp"
}
trap cleanup EXIT INT TERM

pass() { passed=$((passed + 1)); printf '  ok    %s\n' "$1"; }
fail() { failed=$((failed + 1)); printf '  FAIL  %s\n' "$1"; }

# A cezar worktree is a fresh checkout with no node_modules.
if [ ! -d node_modules ]; then
  echo "Installing dependencies (none in this checkout)..."
  if ! npm ci --no-audit --no-fund >"$tmp/install.log" 2>&1; then
    echo "FAIL: npm ci failed"
    tail -40 "$tmp/install.log"
    exit 1
  fi
  pass "npm ci"
fi

echo "Building the Astro site..."
if ! npm run build >"$tmp/build.log" 2>&1; then
  echo "FAIL: npm run build failed"
  tail -40 "$tmp/build.log"
  exit 1
fi
pass "npm run build"

# Ask the OS for a free port, then release it for astro preview.
PORT=$(node -e "const net=require('node:net');const s=net.createServer();s.listen(0,'127.0.0.1',()=>{console.log(s.address().port);s.close()})")
if [ -z "${PORT:-}" ]; then
  echo "FAIL: could not find a free port"
  exit 1
fi

./node_modules/.bin/astro preview --host 127.0.0.1 --port "$PORT" >"$tmp/preview.log" 2>&1 &
pid=$!
base="http://127.0.0.1:$PORT"

ready=0
for _ in $(seq 1 100); do
  if curl -sS --max-time 2 -o /dev/null "$base/" 2>/dev/null; then ready=1; break; fi
  if ! kill -0 "$pid" 2>/dev/null; then break; fi
  sleep 0.2
done
if [ "$ready" != "1" ]; then
  echo "FAIL: astro preview did not answer on $base"
  sed 's/^/  /' "$tmp/preview.log"
  exit 1
fi
echo "Serving $ROOT/dist at $base"

# page <path> — must be 200, non-trivial, and real HTML.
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

for route in / /about /services /services/ai-assessment /services/ai-concierge /pricing /how-it-works /contact /blog /privacy /community; do
  page "$route"
done

# The home page must identify the build, so a correct-looking page from the
# wrong artifact cannot pass this gate.
curl -sS --max-time 10 -o "$tmp/home" "$base/" 2>/dev/null
if grep -q 'name="clockout-build" content="astro"' "$tmp/home"; then
  pass "home carries the astro build marker"
else
  fail "home is missing the astro build marker (wrong artifact?)"
fi

# /services must carry the anchor the AI note links to.
curl -sS --max-time 10 -o "$tmp/services" "$base/services" 2>/dev/null
agents=$(grep -o 'id="agents"' "$tmp/services" | wc -l | tr -d ' ')
if [ "$agents" = "1" ]; then
  pass "/services carries id=\"agents\""
else
  fail "/services carries id=\"agents\" $agents time(s) (expected 1)"
fi

# The pricing page must carry every published figure, so a regression back to
# "Flat"/"Scoped" or a truncated card fails the gate.
curl -sS --max-time 10 -o "$tmp/pricing" "$base/pricing" 2>/dev/null
missing_prices=""
for price in '$995' '$2,995' '$1,000' '$750' '$1,495' '$695'; do
  grep -qF -- "$price" "$tmp/pricing" || missing_prices="$missing_prices $price"
done
if [ -z "$missing_prices" ]; then
  pass "/pricing carries every published price"
else
  fail "/pricing is missing prices:$missing_prices"
fi

# Presence is not enough: every dollar figure on a selling page must trace to
# catalog v7, each offer block must repeat its own terms, and retired v3.0
# wording must be gone. This catches a wrong or misplaced price, not just a
# missing one.
if node scripts/check-catalog.mjs dist >"$tmp/catalog.log" 2>&1; then
  pass "catalog price and term guard across every public page"
else
  fail "catalog price and term guard"
  sed 's/^/  /' "$tmp/catalog.log"
fi

# A page's footer must not offer a link back to the page it is already on.
# In-page anchors, mail and phone links are navigation within the page, not
# self links, so they are ignored.
selflinks=$(BASE="$base" node - <<'NODE'
(async () => {
  const base = process.env.BASE;
  const origin = new URL(base).origin;
  const routes = ['/', '/about', '/services', '/services/ai-assessment', '/services/ai-concierge', '/pricing', '/how-it-works', '/contact', '/blog', '/privacy', '/community'];
  const bad = [];
  for (const route of routes) {
    const html = await (await fetch(base + route)).text();
    const start = html.indexOf('<footer');
    const end = html.indexOf('</footer>');
    if (start < 0 || end < 0) { bad.push(`${route} has no footer`); continue; }
    const footer = html.slice(start, end);
    for (const m of footer.matchAll(/href=\x22([^\x22]*)\x22/g)) {
      const href = m[1];
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) continue;
      const link = new URL(href, base + route);
      if (link.origin !== origin) continue;
      if (link.pathname.replace(/\/+$/, '') === route.replace(/\/+$/, '')) {
        bad.push(`${route} -> ${href}`);
      }
    }
  }
  if (bad.length) { console.log(bad.join('; ')); process.exit(1); }
})();
NODE
)
if [ $? -eq 0 ]; then
  pass "footer has no link to the current page on 11 routes"
else
  fail "footer links to the current page: $selflinks"
fi

# The community's canonical, Whop link and indexing state must agree with the build.
curl -fsS --max-time 10 "$base/community" -o "$tmp/community"
curl -fsS --max-time 10 "$base/sitemap.xml" -o "$tmp/sitemap"
if grep -q 'rel="canonical" href="https://clockout.us/community"' "$tmp/community" &&
  grep -q 'href="https://whop.com/clockout-59ae/clockout-local-business-owners-10"' "$tmp/community" &&
  grep -q 'href="/community"' "$tmp/home"; then
  pass "community canonical, signup destination and site navigation"
else
  fail "community canonical, signup destination or navigation is missing"
fi
if [ "${VERCEL_ENV:-}" = "production" ]; then
  if ! grep -q 'name="robots" content="noindex' "$tmp/community" &&
    grep -q '<loc>https://clockout.us/community</loc>' "$tmp/sitemap"; then
    pass "production community route is indexable and listed in the sitemap"
  else
    fail "production community indexing or sitemap"
  fi
elif grep -q 'name="robots" content="noindex' "$tmp/community" &&
  ! grep -q '<loc>https://clockout.us/community</loc>' "$tmp/sitemap"; then
  pass "community preview is noindex and omitted from the sitemap"
else
  fail "community preview indexing or sitemap"
fi

# The sitemap must date every note and the blog index.
posts=$(ls src/content/blog/*.md 2>/dev/null | wc -l | tr -d ' ')
posts=${posts:-0}
lastmods=$(grep -o '<lastmod>' "$tmp/sitemap" | wc -l | tr -d ' ')
if [ "$posts" -gt 0 ] && [ "$lastmods" = "$((posts + 1))" ]; then
  pass "sitemap lastmod ($lastmods entries)"
else
  fail "sitemap lastmod -> $lastmods (expected $((posts + 1)))"
fi

# The feed must carry every note.
curl -sS --max-time 10 -o "$tmp/rss" "$base/rss.xml" 2>/dev/null
items=$(grep -o '<item>' "$tmp/rss" | wc -l | tr -d ' ')
if [ "$posts" -gt 0 ] && [ "$items" = "$posts" ] && grep -q '<rss ' "$tmp/rss"; then
  pass "rss.xml carries $items items"
else
  fail "rss.xml -> $items items (expected $posts)"
fi

# A stylesheet emitted by the Astro build must resolve, not 404.
asset=$(grep -oE '/_astro/[^"]+\.css' "$tmp/home" | head -1)
if [ -z "$asset" ]; then
  fail "no /_astro/*.css asset referenced by /"
else
  code=$(curl -sS --max-time 10 -o "$tmp/css" -w '%{http_code}' "$base$asset" 2>/dev/null)
  size=$(wc -c <"$tmp/css" 2>/dev/null | tr -d ' ')
  if [ "$code" = "200" ] && [ "${size:-0}" -gt 0 ]; then
    pass "$asset -> 200, ${size} bytes"
  else
    fail "$asset -> ${code:-no response} (stylesheet missing or empty)"
  fi
fi

# The server must not answer a bogus path with a page.
code=$(curl -sS --max-time 10 -o /dev/null -w '%{http_code}' "$base/__verify_missing_page__" 2>/dev/null)
if [ "$code" = "404" ]; then
  pass "/__verify_missing_page__ -> 404"
else
  fail "/__verify_missing_page__ -> ${code:-no response} (expected 404)"
fi

echo
if [ "$failed" -gt 0 ]; then
  echo "FAILED: $failed check(s) failed, $passed passed."
  exit 1
fi
echo "PASSED: all $passed checks passed."
