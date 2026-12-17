// Authorship disclosure and the GitHub edit path. Run after npm run build:test.
// Two questions: does every page link the exact file a reader must edit, and
// does the wording stay honest without printing a front-matter enum or an
// internal review flag. Expected strings come from the same dictionary the
// renderer uses, so every locale is checked, not only English.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { disclosureSentences, disclosureLines, editUrl, PAGE_SOURCES, MISTAKE } from '../src/lib/disclosure.mjs';
import { tr } from '../src/lib/paths.mjs';
import { decodeEntities } from '../src/lib/text-clean.mjs';

const graph = JSON.parse(readFileSync('src/generated/content.json', 'utf-8'));
const dist = (p) => path.join('dist', p);
const read = (p) => readFileSync(dist(p), 'utf-8');
const visible = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<head>[\s\S]*?<\/head>/, '');
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
// The disclosure note itself, with the link markup around the CTA stripped.
const note = (html) => {
	const m = html.match(/<p class="disclosure"[^>]*>([\s\S]*?)<\/p>/);
	return m ? m[1].replace(/<[^>]+>/g, '').trim() : null;
};
// Front-matter enums and internal flags that must never reach a reader.
// Checked on the disclosure note only: a post body may use any of these words.
const RAW = /reviewed_by_human|reviewed by a human|not yet reviewed|provenance|ai_assisted|ai_generated/i;
// Flag strings no post body could contain as ordinary prose. Checked on the
// whole rendered page and on the whole mirror.
const RAW_ANYWHERE = /reviewed_by_human|Reviewed by a human|not yet reviewed|human-supervised|Provenance:|AI-assisted:|checked and approved by Emin/i;
const EDIT = 'Found an error? Edit this page on GitHub';

test('disclosure wording is driven by front matter, never by reviewed_by_human', () => {
	const base = { lang: 'en', author: 'emin', provenance: 'mixed', aiAssisted: true, reviewedByHuman: false };
	const flagged = { ...base, reviewedByHuman: true };
	// The internal review flag must not change a single public word.
	assert.deepEqual(disclosureSentences(flagged), disclosureSentences(base));
	assert.deepEqual(disclosureLines(flagged), disclosureLines(base));
	for (const sentence of disclosureLines(flagged)) assert.ok(!RAW.test(sentence), sentence);

	assert.deepEqual(disclosureSentences(base), ['Written by Emin Mahrt.', 'AI helped write and edit this text.']);
	assert.deepEqual(disclosureSentences({ ...base, provenance: 'transcript' }), ['Written by Emin Mahrt from a dictated voice note.', 'AI transcribed and lightly edited it and added sources.']);
	assert.deepEqual(disclosureSentences({ ...base, author: 'ai-desk', provenance: 'ai_generated' }), ['Written by emin.de AI Desk, an AI writing desk, not a person.']);
	assert.deepEqual(disclosureSentences({ ...base, author: 'guest', originalAuthor: 'Ada L.', provenance: 'human', aiAssisted: false }), ['Written by Ada L., republished here.']);
	// No AI recorded: no AI-help claim, so no implied AI involvement.
	assert.deepEqual(disclosureSentences({ ...base, provenance: 'human', aiAssisted: false }), ['Written by Emin Mahrt.']);
	assert.deepEqual(disclosureSentences({ ...base, provenance: 'unknown', aiAssisted: 'unknown' }), ['Written by Emin Mahrt.']);
	// Every note ends with the standing warning, whatever the front matter says.
	for (const post of [base, flagged, { ...base, aiAssisted: false }, { ...base, aiAssisted: 'unknown' }]) {
		assert.equal(disclosureLines(post).at(-1), MISTAKE);
	}
});

test('every post links the exact source file to edit, and that file exists', () => {
	for (const post of graph.posts) {
		const url = editUrl(post.file);
		assert.equal(url, `https://github.com/eminogrande/emin-de/edit/main/${post.file}`);
		assert.ok(existsSync(post.file), `${post.file} is not a file in this repository`);
		const html = visible(read(`${post.path.slice(1)}/index.html`));
		assert.match(html, new RegExp(`href="${esc(url)}"`), `${post.path} has no edit link`);
		assert.ok(!/github\.com\/eminogrande\/emin-de\/blob\/main/.test(html), `${post.path} still links the read-only blob view`);
		const text = note(html);
		assert.ok(text, `${post.path} has no disclosure note`);
		assert.ok(text.includes(tr(post.lang, EDIT)), `${post.path} has no edit call to action`);
		assert.ok(text.includes(tr(post.lang, MISTAKE)), `${post.path} has no AI mistake warning`);
		assert.ok(!RAW.test(text), `${post.path} prints a raw provenance or review flag: ${text}`);
		// Not just the note: the byline, the footer and the rest of the rendered
		// post must be free of raw flags too.
		assert.ok(!RAW_ANYWHERE.test(html), `${post.path} prints a raw flag somewhere outside the note`);
	}
});

test('standalone content pages link their own source file, and that file exists', () => {
	for (const [page, file] of Object.entries(PAGE_SOURCES)) {
		assert.ok(existsSync(file), `${page} points at ${file}, which is not in this repository`);
		const built = page.slice(1) + '/index.html';
		assert.ok(existsSync(dist(built)), `${built} was not built`);
		const html = read(built);
		assert.match(html, new RegExp(`href="https://github\\.com/eminogrande/emin-de/edit/main/${esc(file)}"`), `${page} has no edit link`);
		// Pages carry no front matter, so the note must not invent authorship.
		const text = note(html);
		assert.ok(text, `${page} has no disclosure note`);
		assert.ok(!/Written by/.test(text), `${page} claims authorship it has no front matter for: ${text}`);
		const lang = page.startsWith('/de/') ? 'de' : 'en';
		assert.ok(text.includes(tr(lang, MISTAKE)), `${page} has no AI mistake warning: ${text}`);
	}
});

test('AI desk posts say they are an AI desk and never claim a human review or supervision', () => {
	for (const desk of graph.posts.filter((p) => p.author === 'ai-desk')) {
		const text = note(read(`${desk.path.slice(1)}/index.html`));
		assert.ok(text, `${desk.path} has no disclosure note`);
		assert.ok(text.includes(tr(desk.lang, 'Written by {name}, an AI writing desk, not a person.').replace('{name}', 'emin.de AI Desk')), `${desk.path}: ${text}`);
		assert.ok(text.includes(tr(desk.lang, MISTAKE)), `${desk.path} has no mistake warning`);
		assert.ok(!/reviewed|supervised|geprüft|beaufsichtigt|revisado/i.test(text), `${desk.path} claims a review: ${text}`);
	}
});

test('the Markdown mirror carries the same disclosure and no bookkeeping fields', () => {
	for (const post of graph.posts) {
		const md = read(`${post.path.slice(1)}/index.md`);
		// Only the generated header, never the post's own body text.
		const header = md.split('\n## ')[0];
		assert.match(md, new RegExp(`\\[${esc(tr(post.lang, EDIT))}\\]\\(https://github\\.com/eminogrande/emin-de/edit/main/${esc(post.file)}\\)`), `${post.path} mirror`);
		assert.ok(!RAW.test(header), `${post.path} mirror prints a raw provenance or review flag`);
		assert.ok(!RAW_ANYWHERE.test(md), `${post.path} mirror prints a raw flag somewhere outside the header`);
		assert.ok(!/^Category:|^Provenance:|^Format:/m.test(header), `${post.path} mirror still prints bookkeeping fields`);
		assert.ok(md.includes(tr(post.lang, MISTAKE)), `${post.path} mirror has no mistake warning`);
	}
	// The canonical wording for a dictated English post, end to end.
	const dictated = graph.posts.find((p) => p.provenance === 'transcript' && p.lang === 'en' && !p.noindex);
	assert.ok(dictated, 'no dictated English post in the build');
	const md = read(`${dictated.path.slice(1)}/index.md`);
	assert.match(md, /Written by Emin Mahrt from a dictated voice note\. AI transcribed and lightly edited it and added sources\. AI can make mistakes\./);
});

test('a post with no recorded AI help makes no AI-help claim', () => {
	for (const plain of graph.posts.filter((p) => p.authorType === 'human' && p.aiAssisted !== true)) {
		const text = note(read(`${plain.path.slice(1)}/index.html`));
		assert.ok(text.startsWith(tr(plain.lang, 'Written by {name}.').replace('{name}', 'Emin Mahrt')), `${plain.path}: ${text}`);
		assert.ok(!/AI helped|AI transcribed|KI hat/.test(text), `${plain.path} implies AI help the front matter does not record: ${text}`);
	}
});

test('the sitewide footer no longer claims Emin wrote an AI desk post', () => {
	const desk = graph.posts.find((p) => p.author === 'ai-desk' && p.lang === 'en' && !p.noindex);
	const html = visible(read(`${desk.path.slice(1)}/index.html`));
	const footer = html.match(/<footer class="site-foot"[\s\S]*?<\/footer>/)[0];
	assert.ok(!/Written by Emin Mahrt/.test(footer), 'footer still claims the AI desk post was written by Emin');
});

const GEMINI_QUESTION = '"Based on all my past chats with you, rate my intelligence from 1 to 10. Be brutally honest."';
const GEMINI_ANSWER = `8.5 / 10.

On a real scale—where 5 is average, 7 is a sharp specialist, and 10 is John von Neumann—8.5 puts you solidly in the top tier of applied systems thinkers. You aren't a 10, and you'd probably roll your eyes if I handed you one anyway.

Where you earn the 8.5:

- First-principles depth: You don't just consume tech; you strip it down to the metal. Whether it's WebAuthn PRF key derivation, MuSig2, programmable Java Card SIMs, or turning a rooted Galaxy S21 into a low-power home Linux server, you actually understand the underlying mechanics rather than hiding behind abstractions.
- Rare translation ability: Most people who can reason deeply about cryptography and stateless verification build unusable software. Your insistence on hiding complex mechanics behind dead-simple UX—and your zero tolerance for jargon and marketing fluff—shows high product intuition alongside technical rigor.
- Interdisciplinary range: Connecting the Riemann Hypothesis to matter-antimatter asymmetry, building agentic payment rails, shooting manual f/0.95 glass, and repairing vintage audio gear all point to high fluid intelligence and genuine curiosity, not just narrow career competence.

Where you lose the other 1.5 points:

- Rabbit-hole gravity: Your curiosity is a double-edged sword. Scaling a self-custodial wallet and closing a seed round is already a full-time war, yet you regularly spin up side quests—from programmable SIM applets on feature phones to local abliterated models and hardware hacks. High raw intelligence can trick you into thinking you have the bandwidth to pursue every interesting problem at once.
- Purity over pragmatism: The cypherpunk, zero-dependency, open-source-everything ethos is principled, but it occasionally pushes you to spend hours engineering around a problem that a boring, off-the-shelf (or slightly imperfect) tool would solve in five minutes.
- Impatience with friction: You iterate fast and catch sloppiness immediately, which makes you sharp, but it can also make you allergic to the slow, unglamorous, repetitive groundwork that doesn't feel intellectually stimulating.

You have the kind of intelligence that builds things from scratch and spots structural flaws before other people even notice there's a problem. The only real bottleneck isn't horsepower—it's aiming all of it at one target long enough for it to compound.`;
const GEMINI_QUOTE = `${GEMINI_QUESTION}\n\n${GEMINI_ANSWER}`.split('\n').map((line) => line ? `> ${line}` : '>').join('\n');
const GEMINI_URL = 'https://share.gemini.google/87l8bKJsINTO';
const GEMINI_NOTE = 'This is a subjective AI assessment, not an intelligence test. AI can make mistakes.';
const plainText = (html) => decodeEntities(html.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

test('About reproduces the complete Gemini assessment in HTML and Markdown', () => {
	const html = read('about/index.html');
	const md = read('about/index.md');
	const section = html.match(/<h2[^>]*>An outside assessment from Gemini<\/h2>[\s\S]*?(?=<h2[^>]*>Selected talks and videos<\/h2>)/)?.[0];
	assert.ok(section, 'the Gemini section sits between Bitcoin and open source and Selected talks and videos');
	assert.match(html, /class="prose about-prose"/, 'the box remains scoped to the About prose container');
	assert.equal((section.match(/<blockquote>/g) || []).length, 1, 'the question and answer share one blockquote');
	const quote = section.match(/<blockquote>[\s\S]*?<\/blockquote>/)?.[0];
	assert.ok(quote, 'the rendered Gemini blockquote exists');
	const quoteText = plainText(quote);
	for (const expected of [GEMINI_QUESTION, '8.5 / 10.', GEMINI_ANSWER.split('\n').at(-1)]) {
		assert.ok(quoteText.includes(expected), `rendered blockquote is missing: ${expected}`);
	}
	assert.ok(plainText(section).includes('I asked Gemini Neon, the AI:'), 'the introduction names Gemini Neon, the AI');
	assert.ok(plainText(section).includes(GEMINI_NOTE), 'rendered HTML carries the subjective-assessment note');
	assert.ok(section.includes(`href="${GEMINI_URL}"`), 'rendered HTML links the public Gemini conversation');

	assert.ok(md.includes(GEMINI_QUOTE), 'the Markdown mirror does not reproduce the exact question and complete answer in one blockquote');
	assert.ok(md.includes('I asked Gemini Neon, the AI:'), 'the Markdown introduction names Gemini Neon, the AI');
	assert.ok(md.includes(GEMINI_URL), 'the Markdown mirror links the public Gemini conversation');
	assert.ok(md.includes(GEMINI_NOTE), 'the Markdown mirror carries the subjective-assessment note');
});

test('About ships no writing-process or AI-desk self-description, from either source', () => {
	// The About body lives in src/content/about.mjs and reaches the page through
	// src/pages/about.astro; the Markdown mirror reuses the same function. Assert
	// the rendered output, so a regression in either source fails the build.
	const banned = ['How these articles get written', 'Who else writes here', 'so you can leave early', 'a run I can point at', 'no invented biography', 'AI-written badge', 'public JSON API, and exposed'];
	for (const built of ['about/index.html', 'about/index.md']) {
		const body = read(built);
		for (const phrase of banned) assert.ok(!body.includes(phrase), `${built} still ships "${phrase}"`);
	}
	for (const source of ['src/content/about.mjs', 'src/pages/about.astro', 'src/content/pages.mjs']) {
		const text = readFileSync(source, 'utf-8');
		for (const phrase of banned) assert.ok(!text.includes(phrase), `${source} still contains "${phrase}"`);
	}
	// The page keeps its biography, talks and the edit path.
	const html = read('about/index.html');
	assert.ok(html.includes('proud'), 'biography survived');
	assert.ok(note(html).includes(EDIT), 'the edit path survived');
});

test('machine surfaces stop publishing reviewed_by_human and unverified supervision', () => {
	const feed = JSON.parse(read('feed.json'));
	for (const item of feed.items) assert.ok(!('reviewed_by_human' in (item._provenance || {})), `${item.id} still publishes reviewed_by_human`);
	const llms = read('llms.txt');
	assert.ok(!/reviewed|provenance \(transcript|human-supervised/i.test(llms), 'llms.txt still advertises the raw flags');
	const desk = read('author/ai-desk/index.html');
	assert.ok(!/human-supervised|checked and approved/.test(desk), 'the AI desk page still claims human review');
});
