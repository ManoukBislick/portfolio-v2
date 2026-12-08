import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPageStories, getStory } from '@/lib/content';
import { pageStoryMetadata } from '@/lib/metadata';
import type { PageContent, Story } from '@/types/storyblok';
import StoryRenderer from '@/components/bloks/StoryRenderer';

/**
 * Every page at the top level of Storyblok, like /about.
 * A new page you publish in Storyblok works straight away at /<its slug>.
 */
export const revalidate = 3600;

export async function generateStaticParams() {
	return (await getPageStories()).map((story) => ({ slug: story.slug }));
}

async function load(slug: string): Promise<Story<PageContent> | null> {
	if (slug === 'home') return null;
	const story = await getStory(slug);
	return story?.content?.component === 'page'
		? (story as Story<PageContent>)
		: null;
}

export async function generateMetadata({
	params,
}: PageProps<'/[slug]'>): Promise<Metadata> {
	const { slug } = await params;
	const story = await load(slug);
	return story ? pageStoryMetadata(story, `/${slug}`) : {};
}

export default async function Page({ params }: PageProps<'/[slug]'>) {
	const story = await load((await params).slug);
	if (!story) notFound();
	return <StoryRenderer story={story} />;
}
