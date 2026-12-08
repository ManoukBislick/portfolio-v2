import type { Metadata } from 'next';
import { getStory } from '@/lib/content';
import { pageStoryMetadata } from '@/lib/metadata';
import type { PageContent, Story } from '@/types/storyblok';
import StoryRenderer from '@/components/bloks/StoryRenderer';

export const revalidate = 3600;

/** Used when the Blog folder in Storyblok has no start page (yet). */
const fallback = {
	content: {
		component: 'page',
		body: [
			{ _uid: 'blog-intro', component: 'page_hero', title: 'Blog' },
			{ _uid: 'blog-list', component: 'article_list' },
		],
	},
} as Story<PageContent>; // Only `content` is read from it.

export async function generateMetadata(): Promise<Metadata> {
	// The start page of the folder is a `page` story.
	const story = (await getStory('blog/')) as Story<PageContent> | null;
	return pageStoryMetadata(story ?? fallback, '/blog');
}

export default async function BlogPage() {
	return <StoryRenderer story={(await getStory('blog/')) ?? fallback} />;
}
