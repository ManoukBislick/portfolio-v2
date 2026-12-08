import { storyblokEditable } from '@storyblok/react/rsc';
import { getNextProject, toProject } from '@/lib/content';
import type { BlokProps, ProjectContent, Story } from '@/types/storyblok';
import ProjectTemplate from '@/components/templates/ProjectTemplate';
import RichText from './RichText';

/** Content type `project`: one project page. */
export default async function ProjectBlok({
	blok,
	meta,
}: BlokProps<ProjectContent> & { meta: Story }) {
	const project = toProject({ ...meta, content: blok });
	const next = await getNextProject(project.slug);

	return (
		<ProjectTemplate
			attrs={storyblokEditable(blok)}
			project={project}
			body={<RichText document={blok.body} />}
			next={next}
		/>
	);
}
