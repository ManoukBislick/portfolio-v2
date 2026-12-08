import { storyblokEditable } from '@storyblok/react/rsc';
import { PageHero } from '@/components/organisms';
import type {
	BlokProps,
	PageHeroBlok as PageHeroBlokData,
} from '@/types/storyblok';

export default function PageHeroBlok({ blok }: BlokProps<PageHeroBlokData>) {
	return (
		<PageHero
			attrs={storyblokEditable(blok)}
			title={blok.title}
			intro={blok.intro}
		/>
	);
}
