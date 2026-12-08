import type { Metadata } from 'next';
import { getStory } from '@/lib/content';
import { pageStoryMetadata } from '@/lib/metadata';
import type { PageContent, Story } from '@/types/storyblok';
import StoryRenderer from '@/components/bloks/StoryRenderer';

export const revalidate = 3600;

/** Used when the Projects folder in Storyblok has no start page (yet). */
const fallback = {
	content: {
		component: 'page',
		body: [
			{ _uid: 'projects-intro', component: 'page_hero', title: 'Projects' },
			{ _uid: 'projects-grid', component: 'project_grid' },
		],
	},
} as Story<PageContent>; // Only `content` is read from it.

export async function generateMetadata(): Promise<Metadata> {
	// The start page of the folder is a `page` story.
	const story = (await getStory('projects/')) as Story<PageContent> | null;
	return pageStoryMetadata(story ?? fallback, '/projects');
}

export default async function ProjectsPage() {
	return <StoryRenderer story={(await getStory('projects/')) ?? fallback} />;
}
