// Byline helpers shared by the build loader, Astro components and surfaces.
import config from '../../site.config.mjs';
import { label } from './paths.mjs';

export function displayAuthor(post) {
	return config.authors[post.author].type === 'guest' && post.originalAuthor ? post.originalAuthor : config.authors[post.author].name;
}

export function authorLabel(post) {
	const author = config.authors[post.author];
	// The desk label only. reviewed_by_human is an internal workflow flag and
	// never becomes public copy.
	return label(author.label, post.lang, `author.${post.author}.label`);
}

