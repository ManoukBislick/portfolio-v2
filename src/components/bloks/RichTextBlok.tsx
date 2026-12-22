import { storyblokEditable } from '@storyblok/react/rsc';
import { Container } from '@/components/atoms';
import Reveal from '@/components/animations/Reveal';
import type {
	BlokProps,
	RichTextBlok as RichTextBlokData,
} from '@/types/storyblok';
import RichText from './RichText';

/** A section with just text, in a narrow, readable column. */
export default function RichTextBlok({ blok }: BlokProps<RichTextBlokData>) {
	return (
		<section className="py-12 sm:py-16" {...storyblokEditable(blok)}>
			<Container narrow>
				<Reveal>
					<RichText document={blok.body} />
				</Reveal>
			</Container>
		</section>
	);
}
