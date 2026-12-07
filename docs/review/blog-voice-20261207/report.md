# Blog voice and disclosure review — 2026-12-07

## Result

The review covered 921 Markdown posts and 21 standalone routes. It did not mass-rewrite the blog or optimize for detector scores. Mechanical findings were leads for editorial review, not proof that text needed changing.

```mermaid
flowchart LR
    A[921 posts and 21 routes] --> B[Evidence-backed findings]
    B --> C[Independent editorial panel]
    C --> D[Bounded native cleanup]
    D --> E[Disclosure and exact-source edit links]
    E --> F[15 article translations and 22 UI locales]
    F --> G[Combined cloud verification]
    G --> H[Pull request]
```

## Implemented changes

| Area | Verified change |
|---|---|
| About | Removed the writing-process and AI-desk self-description sections, including pipeline narration and unsupported trust claims. Biography, talks and external links remain. |
| Voice article | Removed public word-lock, detector and edit-count self-measurement. Preserved Emin's argument, cadence and raw transcript. |
| Internal bookkeeping | Removed `voice_rewrite`, `review_status`, `voice_check` and `emin_check_pct` from 194 native posts without changing their bodies or unrelated front matter. |
| Public disclosure | Added one shared note for author identity, recorded AI assistance and the standing warning that AI can make mistakes. Raw provenance enums and human-review flags are not public wording. |
| Reader corrections | Added direct GitHub edit links to the exact source file for every post and the mapped standalone content pages. These are edit links, not read-only blob links. |
| Unsupported claims | Removed public claims of human supervision or approval that the metadata did not support. The site footer no longer attributes AI-desk posts to Emin. |
| Native editorial cleanup | Changed eight English posts in total: the voice article, four higher-risk/authorship posts and three slop/meta posts. One follow-up repaired a single grammar clause. |
| Translation parity | Synchronized 15 existing article translations. Added the eight disclosure/edit strings in 22 locales while preserving hand-written English and German strings. |
| Authorship correction | Marked the explicitly Claude-written proud article as AI-desk/AI-generated in English, German and Turkish. Its disclosed Claude output remains intact. |

## Deliberately preserved

- The voice article's raw transcript.
- The six original investing-diary H2 headings and their deep-link anchors.
- The Black Magic collaboration credit naming Emin, emino.ai, Bane and ChatGPT.
- The full-stack guide's benign first-person closing sentence.
- Guest writing, interviews, quotations and non-native cadence.
- Honest descriptions of actual human/AI collaboration.

Twelve lower-risk flagged posts were kept because their matches were quotations, precise technical language or truthful process descriptions. No edits were invented to improve a slop or detector metric.

## Independent review

Three cold editorial reviews completed through the authorized router. The served model IDs were MiniMax-M4, glm-5.4 and k3. All recommended editing the public machine flags and self-measurement while preserving dictated voice and honest AI disclosures. Their findings informed review; they were not treated as instructions to rewrite every post.

## Verification

Final code revision: `cbbb0dcec7531f371fee79eac7278ff02cc7d1f3`. All execution and browser checks ran on authorized cloud hosts, not on Emin's Mac.

- Baseline `b6a31da`: `npm ci` and `npm run check` exited 0; `npm test` passed 40/40; production `npm run build` exited 0.
- Final revision: `npm run build:test` exited 0 with 1,232 pages; `npm test` passed 40/40; production `npm run build` exited 0 with 1,229 pages and 6,632 distribution files.
- Independent production audit: 921/921 post HTML files and 921/921 Markdown mirrors contain the disclosure, AI-mistake warning and exact-source edit URL. Eight standalone source mappings passed. Raw public review flags and audit failures: zero.
- Ten final Chromium runs covered five routes at 1,440 px and 390 px. Disclosure/CTA visibility, exact hrefs, menus, image loading, horizontal containment and error monitoring passed with zero failures.
- The mobile language menu required one CSS-line repair, changing its horizontal anchor from `inset-inline-end: 0` to `left: 0`. A follow-up proved the last language is reachable by normal scrolling and keyboard at 390 px, with no page errors.
- Parent visual review through the authorized router confirmed the removed About sections are absent and the About, Proud AI and voice disclosures and edit links are legible. One Thai menu label lacked glyphs in the cloud Chromium font environment; this is a host-font note, not a layout or content failure.

## Not changed

- No audio asset was added for the voice article's existing audio promise.
- Six original investing-diary heading em dashes remain to preserve deep links.
- Two pre-existing Chinese photo-post text-preservation failures are unrelated to this branch.
- No production deployment is part of this review. Release requires Emin's explicit approval.
