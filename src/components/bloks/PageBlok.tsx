import {
	storyblokEditable,
	StoryblokServerComponent,
} from '@storyblok/react/rsc';
import type { BlokProps, PageContent } from '@/types/storyblok';

/** Content type `page`: the sections of the page, top to bottom. */
export default function PageBlok({ blok }: BlokProps<PageContent>) {
	return (
		<div {...storyblokEditable(blok)}>
			{blok.body?.map((section) => (
				<StoryblokServerComponent blok={section} key={section._uid} />
			))}
		</div>
	);
}
