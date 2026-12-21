/**
 * All of the site's stories live in one folder in Storyblok, so the space
 * can hold other sites too:
 *   portfolio/            the homepage (the folder's start page)
 *   portfolio/about       pages, at /about
 *   portfolio/projects/   the Projects page, and portfolio/projects/<slug> for each project
 *   portfolio/blog/       the Blog page, and portfolio/blog/<slug> for each article
 *
 * The scripts in scripts/ import this file too, so it imports nothing.
 */
export const STORYBLOK_FOLDER = 'portfolio';

/** The Storyblok full slug for a path on the site: '' → 'portfolio/', 'blog/' → 'portfolio/blog/'. */
export function toFullSlug(path: string): string {
	return `${STORYBLOK_FOLDER}/${path.replace(/^\/+/, '')}`;
}

/** The path on the site for a Storyblok full slug: 'portfolio/' → '/', 'portfolio/blog/x' → '/blog/x'. */
export function toSitePath(fullSlug: string): string {
	const slug = fullSlug.replace(/^\/+|\/+$/g, '');
	const inFolder =
		slug === STORYBLOK_FOLDER
			? ''
			: slug.startsWith(`${STORYBLOK_FOLDER}/`)
				? slug.slice(STORYBLOK_FOLDER.length + 1)
				: slug;
	return `/${inFolder}`;
}
