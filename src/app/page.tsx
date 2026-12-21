import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getStory } from '@/lib/content';
import { toFullSlug } from '@/lib/paths';
import { pageStoryMetadata } from '@/lib/metadata';
import type { PageContent, Story } from '@/types/storyblok';
import StoryRenderer from '@/components/bloks/StoryRenderer';
import SetupNotice from '@/components/bloks/SetupNotice';

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
	// The homepage is a `page` story.
	const story = (await getStory('')) as Story<PageContent> | null;
	return pageStoryMetadata(story, '/');
}

export default async function HomePage() {
	const story = await getStory('');
	if (!story) {
		if (process.env.NODE_ENV === 'production') notFound();
		return <SetupNotice slug={toFullSlug('')} />;
	}
	return <StoryRenderer story={story} />;
}
