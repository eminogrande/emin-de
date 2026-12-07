// Public wording for who wrote a text, whether AI helped, and the standing
// warning that AI can make mistakes.
//
// Driven only by front matter the loader already validates (author type,
// provenance, ai_assisted). It never prints a front-matter enum, never prints
// reviewed_by_human, and never claims a human review the front matter does not
// record. reviewed_by_human is an internal workflow flag; changing it must not
// change a single word on the page.
import config from '../../site.config.mjs';
import { tr } from './paths.mjs';
import { displayAuthor } from './content-build-shared.mjs';

export const EDIT_LABEL = 'Found an error? Edit this page on GitHub';
// Site-level and unconditional: the site uses AI, so every page says so.
export const MISTAKE = 'AI can make mistakes.';

// The exact repository file a reader has to edit to change this page.
export const editUrl = (file) => `${config.repo}/edit/main/${file}`;

// Who wrote it (always), and AI help (only when ai_assisted is true).
export function disclosureSentences(post) {
	const author = config.authors[post.author];
	const lang = post.lang;
	const name = displayAuthor(post);
	const out = [];

	if (author.type === 'ai_editorial') out.push(tr(lang, 'Written by {name}, an AI writing desk, not a person.', { name }));
	else if (author.type === 'guest') out.push(tr(lang, 'Written by {name}, republished here.', { name }));
	else if (post.provenance === 'transcript') out.push(tr(lang, 'Written by {name} from a dictated voice note.', { name }));
	else out.push(tr(lang, 'Written by {name}.', { name }));

	if (post.aiAssisted === true && author.type !== 'ai_editorial') {
		out.push(post.provenance === 'transcript' ? tr(lang, 'AI transcribed and lightly edited it and added sources.') : tr(lang, 'AI helped write and edit this text.'));
	}
	return out;
}

// The whole note for a post: its own sentences plus the standing warning.
export function disclosureLines(post) {
	return [...disclosureSentences(post), tr(post.lang, MISTAKE)];
}

// The same note plus the propose-an-edit path, for the Markdown mirror.
export function disclosureMarkdown(post) {
	return `${disclosureLines(post).join(' ')} [${tr(post.lang, EDIT_LABEL)}](${editUrl(post.file)})`;
}

// Standalone content pages carry no front matter, so they make no authorship
// claim: the standing warning and the edit path only. The value is the file
// that holds the page's own text, not the mirror generator.
export const PAGE_SOURCES = {
	'/about': 'src/content/about.mjs',
	'/agent-ready': 'src/pages/agent-ready.astro',
	'/contact': 'src/pages/contact.astro',
	'/developers': 'src/pages/developers.astro',
	'/principles': 'src/content/principles.mjs',
	'/de/principles': 'src/content/principles.mjs',
	'/privacy': 'src/content/pages.mjs',
	'/sayings': 'src/lib/sayings.mjs',
};
