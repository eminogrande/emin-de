# Changelog

## 2026-12-17 — What others say about me

- The Gemini rating bullet becomes a normal section: four paraphrased bullets (mechanics depth, simple interfaces, range, fair criticism) with the public conversation link and a short subjective-AI note. No intelligence rating, no blockquote.
- Disclosure test pins the section heading, link and note in HTML and Markdown, and asserts the rating and full quote stay gone.

## 2026-12-17 — About cut to sourced bullets

- About body replaced by short bullet groups (Now, Before, In the open, Talks, Elsewhere, Contact), one source link per fact. The prose biography and the full Gemini blockquote are gone; the rating survives as one bullet with the public conversation link and the subjective-AI caveat.
- disclosure test updated: pins the one-line assessment plus link and caveat in HTML and Markdown, and asserts no blockquote wall remains.
- Removed the now-dead About blockquote CSS.
- Verified on the VPS: build:test plus npm test 41/41 (xmllint installed).

## 2026-12-16 — Hosting moved to a self-hosted VPS

- Production now runs on a VPS as a systemd Node origin (`server.mjs`, port 4321) behind Caddy with
  automatic TLS. Cloudflare Workers/Pages/R2 for this account were deleted; the Cloudflare deploy
  job is gated off and the push-to-main trigger removed so pushes no longer redeploy to Cloudflare.
- Added `deploy/vps/` with the exact systemd unit, Caddyfile snippet and an update runbook.
- `docs/HOSTING.md` keeps the original Cloudflare decision as history and points to the VPS runbook.

## 2026-11-29: Why I Started Writing Articles With My Voice + clickable quote TL;DR + slop detector

- Published `content/posts/en/2026/why-i-started-writing-with-my-voice.md` from Emin's 6-minute voice transcript (99.35% exact raw-word match in spoken prose, 10 verified public sources, measured stats table, untouched raw transcript appendix). Publication approved by Emin.
- Generated house-style charcoal-and-oil cover (`content/media/why-i-started-writing-with-my-voice/cover.png`) plus nine transparent section illustrations (`content/media/why-i-started-writing-with-my-voice/sections/*.webp`), visually checked on cream (`#FDF6E3`) and dark (`#333333`) contact sheets.
- Updated `src/components/Post.astro`, `src/styles/global.css`, `src/lib/content-build.mjs`, and `plugins/check_draft.py` so TL;DR entries matching section `basically` quotes render as clickable anchor links jumping straight to each section (allowing up to 10 quote items when all match `basically`), while preserving existing 2-4 item TL;DRs unchanged and excluding untouched `## Raw transcript` appendices from banned-word lint.
- Added reusable `plugins/check_slop.py` detector supporting single-post word-lock + verbatim quote + AI fingerprint scoring (with optional Pangram/GPTZero API hooks) and `--audit-all` corpus auditing across native posts.

```mermaid
flowchart LR
    A[Voice transcript] --> B[Word-lock + slop check]
    B --> C[Clickable quote TL;DR + 9 section illustrations]
    C --> D[emin.de deploy]
```

## 2026-11-17: Sourced About page with talks and videos

Expanded `/about` with a dated public biography of Emin Henri Mahrt, inline sources for proud, Dropspot, Abend, æternity, BSDEX and Nuri, four selected conference recordings, and further event and interview links. Removed unsupported or stale claims including DFJV recognition, "first and only", Mastercard, 100+ countries, a 100-person æternity team and authorship of Liechtenstein's Blockchain Act. HTML and `/about/index.md` now render from `src/content/about.mjs`; the shared YouTube handler loads `youtube-nocookie.com` only after a reader clicks. Research and exclusions: `docs/RESEARCH-emin-mahrt-about-20261117.md`.

```mermaid
flowchart LR
    A[Public sources] --> B[One About Markdown source]
    B --> C[HTML and Markdown mirror]
    A --> D[Four lazy YouTube embeds]
```

## 2026-11-17: Gelddrucken in Neukölln

- `1c3b33eb`: German long-form essay from Emin's 2013 Bitcoin chat, with 23 verbatim speaker-attributed quotes, transparent mining calculations and a sourced Mt. Gox chronology. Publication approved by Emin.
- `72f3e3d`: charcoal-and-oil cover plus seven transparent section illustrations, visually checked on cream and dark backgrounds. Updated by Hermes Agent for Emin Mahrt.

```mermaid
flowchart LR
    A[2013 Bitcoin chat] --> B[Fact-checked German essay]
    B --> C[Cover and seven section illustrations]
```

## 2026-10-28: An agent can pick up the phone

Added an English essay adapted from Emin's conversation about useful agent work, model reliability, paid tool access and public product ideas. Includes a generated cover and twelve section illustrations. Publication approved by Emin. Sensitive operational details, private personal information, internal finances and unverified product claims are omitted. AI assistance remains marked.

```mermaid
flowchart LR
    A[Conversation] --> B[English essay approved for publication]
    B --> C[Cover and twelve illustrations]
```

## 2026-10-28: Agent tools, paid per job

Prepared an English essay adapted from Emin's conversation about agent tools, micropayments and responsibility for Nuri, approved by Emin for publication. Includes a generated cover and twelve section illustrations. Ambiguous personal details and unverified numerical or technical guarantees are omitted. AI assistance remains marked.

```mermaid
flowchart LR
    A[Conversation] --> B[English essay approved by Emin]
    B --> C[Cover and twelve illustrations]
```

## 2026-10-18: Fazua contact wording

Replaced the free-help wording with a plain invitation to get in touch, in all eleven editions and the linked Mac README. Technical settings are unchanged.

```mermaid
flowchart LR
    A[Emin corrects contact wording] --> B[Plain invitation in all editions]
```

## 2026-10-18: Fazua raw value 1938 and Berlin contact

- `13977268`: updated the English Fazua guide with raw 1938 (69.768 km/h, displayed 69.77), unchanged 2121 mm wheel length, and a contact invitation in Berlin via the existing public emin@emin.de address. Updated by Hermes Agent for Emin Mahrt.

```mermaid
flowchart LR
    A[Original result: raw 1528] --> B[Update: raw 1938]
    B --> C[Berlin contact: emin@emin.de]
```

## 2026-10-06 (magazine redesign, emin.de as the original, free speech)

A bright personal magazine instead of a docs page, emin.de as the canonical home of every post, and free speech as the site's core rule.

- **Free speech is the core principle.** Nothing is hidden for its topic, its words, its provenance or a pending review. The provenance-based `noindex` policy (`indexing.noindexProvenance`) is gone; all 197 posts are indexable and in the sitemap, feeds and `llms.txt`. Only `draft: true`, written by the author, hides a post. A test fails if any content post is `noindex`. Why: Emin is a journalist and the publisher of proud magazine; "never ever again censor free speech".
- `/principles` and `/de/principles` (with Markdown mirrors and hreflang), a footer line "Free speech. Nothing here is censored. AI help is labelled, the words are mine.", and `publishingPrinciples` in Organization and BlogPosting schema.
- Publisher identity in `site.config.mjs` (`publisher`: journalist, publisher of proud magazine). Person schema: `jobTitle` "Journalist, publisher", `worksFor` proud magazine, `knowsAbout` journalism, `sameAs` GitHub, LinkedIn, X, Medium, Substack and proud.de (which 302-redirects to the Issuu archive).
- The 7 previously quarantined posts (Zanzibar land and solar guides, JustMusic Berlin, the flywheel and Lightning/Nostr pieces) are back, imported with their original text.
- **emin.de is the original.** Every imported post now has its canonical on emin.de. The first-published URL moved to `original_url` (189 files, front matter only, bodies untouched; `scripts/migrate-canonical.mjs`, idempotent). It appears in JSON-LD as `sameAs`/`isBasedOn`, in the Markdown mirror and as "First published on Medium/Substack/emino.app, <date>" under each post. `datePublished` stays the original date; `dateModified` is the rewrite date. The loader rejects any canonical off this origin.
- Sitemap lists every indexable post with `lastmod` and reciprocal hreflang where translations exist.
- Redirects: `redirects` map in `site.config.mjs` plus every old emino.app slug, generated into `src/generated/redirects.json` (served as 301 by the Worker and the Node origin), `public/_redirects`, and `docs/REDIRECTS-emino-app.md` (every emino.app URL to emin.de URL pair, plus the shared/ambiguous ones that need a decision).
- robots.txt adds `Applebot-Extended` to the welcomed crawlers (GPTBot, OAI-SearchBot, ChatGPT-User, Google-Extended, Googlebot, Bingbot, PerplexityBot, ClaudeBot, CCBot and others).
- BlogPosting: author is a full Person with `sameAs`; `speakable` from the TL;DR (or headline + dek); BreadcrumbList kept.
- `verification: { google, bing }` slots in `site.config.mjs`; a meta tag is emitted only when filled.
- **Design.** Newsreader display serif, self-hosted from `@fontsource-variable/newsreader` (no third-party font request), system sans for UI. Warm paper `#FAF7F0`, ink `#141414`, one accent (`#D9481C`, darkened to `#B93C14` for text at 5.3:1). Masthead with a large wordmark; hero `clamp(3rem, 7vw, 6.5rem)`; lead story with a 3:2 cover; 3-column image grid; theme rows (Nuri & Bitcoin, Agents & AI, Building, Science, Culture); compact "More" list. Hairline rules, no boxed cards. Article body in serif at 1.2-1.3rem, line-height 1.6, ~68 characters per line, with a drop cap on prose-first posts. Dates read "16 September 2026" / "16. September 2026" with reading time. Every text is at least 17px (tested). Mobile: single column at 700px and below, no horizontal scroll.
- **Covers.** Each post's `image`/`cover`, or else the first image in its media folder, is cropped to 3:2 WebP at 480/960/1440px (`scripts/lib/covers.mjs`, attention-based crop). Without an image, a typographic SVG cover is generated at build time (no paid API, no network). 174 photo covers, 23 generated.
- **Photos.** `/photos` gallery from `public/photos/*.jpg|webp` with captions from `public/photos/photos.json` (schema in `photos.schema.json`, guide in `docs/PHOTOS.md`). A portrait slot on the home page and `/about` reads `public/photos/portrait.(jpg|webp)`; until it exists, a monogram fallback is shown (hidden on phones).
- **AI disclosure.** One small provenance badge per post (human-written / human + AI / AI-written) and one explainer line in the footer and on `/about`. The long "AI-written, human-supervised: not yet reviewed" sentence no longer repeats on cards; it stays on the post page footer, in the Markdown mirror and in schema (`creativeWorkStatus`), unchanged.
- **Bug fixes** (display only, bodies untouched): "Untitled" titles fall back to the first H1, or to "Photo, 6 January 2026"; entities decoded once (including the broken `&x27;`); URLs, `[image: ...]`, pasted front matter and blockquote markers stripped from excerpts; dangling colons and full stops trimmed from titles (abbreviations such as "A.M." kept); a paragraph that is only a YouTube/Vimeo URL renders as "Watch the video on YouTube" (same href); "supervised byEmin" spacing.
- `npm run import:staging -- <dir> [--dry-run]`: re-runnable import of posts and media (also from a `quarantine/` folder). It never drops or hides a post, removes `noindex`/`index`/`quarantine` keys, moves external canonicals to `original_url`, refuses to change a body, then runs the content validator and the word-preservation check. The Emin-voice rewrites are not imported yet.
- Tests: 26 engine tests (new: original/canonical, schema, free speech, import policy, redirects, robots, design gates, display cleanup). `scripts/screens.mjs` takes 1440px and 390px full-page screenshots with Playwright.

## 2026-10-06

Markdown-first blog engine, usable as a template.

- Content moved from `src/content/articles.mjs` to Markdown files under `content/posts/<lang>/<yyyy>/<slug>.md`. Why: the owner wants every post public and readable on GitHub, and a Markdown file is the format both people and models already read.
- One config file, `site.config.mjs`, holds all site identity (origin, authors, locales, categories, formats, analytics, Cloudflare account). Why: emin.de is the template for further sites; forking should mean editing one file plus `content/`.
- One loader validates front matter and renders every surface from the same parse: HTML, `index.md` mirrors, JSON API, MCP, RSS/Atom/JSON Feed per language, sitemap with hreflang, `llms.txt`, `llms-full.txt`, OG cards. Invalid content fails the build.
- Listing routes per category, format, author, year archive, `/talks` (VideoObject schema) and `/changelog`, per language. A language route exists only where a post in that language exists; translations must link back.
- Authors registry with three honest types: `human`, `ai_editorial` (openly labelled AI desk, Organization in schema, no bio or photo) and `guest` (credited by `original_author`). The build rejects AI text under a human byline.
- Imported 3 Substack posts (canonical to Substack) and 186 staged posts from emino.app and Medium (canonical to the originals). `mixed` and `unknown` provenance render `noindex` until reviewed. Raw HTML in imports is sanitised, Hugo shortcodes become links, and a text-preservation test proves no word is dropped.
- Hosting decided: Cloudflare Workers + Static Assets, deployed by a GitHub Action on push to `main` (prepared, not deployed). GitHub Pages rejected: no response headers, no content negotiation.
- Analytics hooks, off by default: PostHog in `cookieless_mode: "always"`, GA4 only after explicit opt-in. Daily/weekly/monthly HogQL traffic report as a GitHub Action, no LLM.
- IndexNow ping for changed posts on deploy; key file in `public/`.
- `skills/` (transcript-to-post, daily AI-desk post, repurpose-to-social, weekly traffic report, monthly SEO/AIO audit) and `plugins/` (draft checker, traffic report, IndexNow, Substack import).
- Discovery documents that were advertised but missing (`/openapi.json`, `/auth.md`, `/.well-known/api-catalog`, `/.well-known/mcp/server-card.json`) are now generated from the code that serves them; links to never-implemented documents were removed from the Link header.
- Removed the stub `/.well-known/oauth-protected-resource/[...path]` route: it broke `astro build` on `main` and the site has no OAuth.

## 2026-09-11

Initial public scaffold.

- Content architecture: `src/content/articles.mjs` as the single source for HTML, Markdown mirrors, sitemap, `llms.txt`, `llms-full.txt`, the JSON API, MCP tool output and the x402 corpus. Why: hand-maintained parallel surfaces drift, and every new scanner check would otherwise be a multi-file diff.
- First article: *What agent ready actually means*, 1573 words, seven sections, each with a standalone `Basically,` takeaway, a scanner comparison table and real RFC sources.
- Flagship `/agent-ready` page: 10 FAQ entries with FAQPage schema, a HowTo, and a table of live machine surfaces that can be fetched as proof rather than claimed.
- Pages: home, posts index, article route, `/agent-ready`, `/developers`, `/about`, `/contact`, `/privacy`, each with a Markdown mirror.
- Entity layer: Organization with knowsAbout, WebSite with SearchAction, Person with sameAs, BlogPosting plus BreadcrumbList per article.
- `llms.txt` written with Markdown links only. Bare URLs fail the Lighthouse `llms-txt` audit, and a present-but-invalid file scores worse than no file at all.
