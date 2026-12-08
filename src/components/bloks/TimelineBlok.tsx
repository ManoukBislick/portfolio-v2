import { storyblokEditable } from '@storyblok/react/rsc';
import { Timeline } from '@/components/organisms';
import type {
	BlokProps,
	TimelineBlok as TimelineBlokData,
} from '@/types/storyblok';

export default function TimelineBlok({ blok }: BlokProps<TimelineBlokData>) {
	return (
		<Timeline
			attrs={storyblokEditable(blok)}
			title={blok.title}
			intro={blok.intro}
			items={(blok.items ?? []).map((item) => ({
				id: item._uid,
				period: item.period,
				title: item.title,
				place: item.place,
				description: item.description,
				attrs: storyblokEditable(item),
			}))}
		/>
	);
}
