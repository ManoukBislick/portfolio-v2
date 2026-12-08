import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProjectStories, getStory, toProject } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';
import type { ProjectContent, Story } from '@/types/storyblok';
import StoryRenderer from '@/components/bloks/StoryRenderer';

export const revalidate = 3600;

export async function generateStaticParams() {
	return (await getProjectStories()).map((story) => ({ slug: story.slug }));
}

async function load(slug: string): Promise<Story<ProjectContent> | null> {
	const story = await getStory(`projects/${slug}`);
	return story?.content?.component === 'project'
		? (story as Story<ProjectContent>)
		: null;
}

export async function generateMetadata({
	params,
}: PageProps<'/projects/[slug]'>): Promise<Metadata> {
	const story = await load((await params).slug);
	if (!story) return {};
	const project = toProject(story);
	return pageMetadata({
		title: project.title.replace(/\*/g, ''),
		description: project.seoDescription,
		path: project.href,
		image: project.cover,
	});
}

export default async function ProjectPage({
	params,
}: PageProps<'/projects/[slug]'>) {
	const story = await load((await params).slug);
	if (!story) notFound();
	return <StoryRenderer story={story} />;
}
