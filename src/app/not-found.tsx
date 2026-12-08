import type { Metadata } from 'next';
import { Button, Container } from '@/components/atoms';
import Reveal from '@/components/animations/Reveal';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
	return (
		<section className="flex min-h-[70svh] items-center py-16 sm:py-24">
			<Container>
				<Reveal
					onLoad
					stagger={0.12}
					className="flex flex-col items-center gap-5 text-center"
				>
					<h1 className="flex flex-col items-center gap-6">
						<span className="block text-[clamp(9rem,4rem+22vw,22rem)] leading-[0.8] tracking-[-0.04em] lining-nums">
							4<em className="text-sage-500">0</em>4
						</span>{' '}
						<span className="block text-3xl sm:text-4xl">
							This page went for a <em className="text-sage-600">walk.</em>
						</span>
					</h1>
					<p className="max-w-md text-lg font-light text-sage-800">
						It may have moved, or the link has a typo.
					</p>
					<Button href="/" className="mt-3">
						Back to the homepage
					</Button>
				</Reveal>
			</Container>
		</section>
	);
}
