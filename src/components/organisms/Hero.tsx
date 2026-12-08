import type { Action, EditableAttrs, ImageData } from '@/types/content';
import { cn } from '@/lib/utils';
import { Button, Container, Picture, withAccents } from '@/components/atoms';
import Reveal from '@/components/animations/Reveal';
import SplitReveal from '@/components/animations/SplitReveal';
import ImageReveal from '@/components/animations/ImageReveal';
import Parallax from '@/components/animations/Parallax';

const PLACEHOLDER: ImageData = {
	src: '/images/placeholders/portrait-1.svg',
	alt: 'Portrait placeholder',
};

/** The first photo as a large arch, with a thin outline of the same arch set slightly behind it. */
function HeroPhoto({ image }: { image: ImageData }) {
	return (
		<div className="relative mx-auto aspect-[42/58] w-full max-w-[22rem] sm:max-w-[26rem]">
			<span
				aria-hidden="true"
				className="absolute inset-[18%] rounded-full bg-sage-600/25 blur-3xl"
			/>
			<span
				aria-hidden="true"
				className="rounded-arch absolute top-[4%] left-0 h-[96%] w-[94%] border border-sage-600"
			/>
			<Parallax speed={6} className="absolute top-0 right-0 h-[96%] w-[94%]">
				<ImageReveal
					onLoad
					delay={0.15}
					className="rounded-arch size-full bg-sage-900 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]"
				>
					<div className="relative size-full">
						<Picture
							image={image}
							fill
							priority
							sizes="(min-width: 1024px) 26rem, (min-width: 640px) 26rem, 90vw"
						/>
					</div>
				</ImageReveal>
			</Parallax>
		</div>
	);
}

export interface HeroProps {
	eyebrow?: string;
	headline?: string;
	intro?: string;
	/** Empty image fields can come through as null; they are skipped. */
	images?: Array<ImageData | null>;
	actions?: Action[];
	attrs?: EditableAttrs;
	className?: string;
}

/**
 * Homepage intro on a dark green background: a small line, the name very large, an intro
 * and buttons on the left, a large photo on the right. `data-hero` turns the header dark too
 * (see globals.css). `actions` is a list of buttons: { label, href, variant }.
 */
export default function Hero({
	eyebrow,
	headline,
	intro,
	images = [],
	actions = [],
	attrs,
	className,
}: HeroProps) {
	const links = actions.filter((action) => action?.href && action?.label);
	const photo = images.find((image) => image?.src) ?? PLACEHOLDER;

	return (
		<section
			data-hero=""
			// Header plus hero fill the screen: the header is 4.75rem high, 6rem from sm up.
			className={cn(
				'flex min-h-[calc(100svh-4.75rem)] flex-col justify-center overflow-hidden rounded-b-[2.5rem] bg-sage-950 pt-6 pb-20 text-sage-100 sm:min-h-[calc(100svh-6rem)] sm:rounded-b-[3.5rem] sm:pt-10 sm:pb-28',
				className,
			)}
			{...attrs}
		>
			<Container className="grid items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-12">
				<div className="relative z-10 flex flex-col items-start gap-6">
					{eyebrow ? (
						<Reveal onLoad>
							<p className="font-serif text-3xl leading-none text-sage-300 italic sm:text-4xl">
								{eyebrow}
							</p>
						</Reveal>
					) : null}

					<SplitReveal
						as="h1"
						onLoad
						delay={0.1}
						className="font-serif text-[clamp(4.25rem,14vw,11.5rem)] leading-[0.86] tracking-[-0.03em] text-cream-50"
					>
						{withAccents(headline, 'text-sage-300')}
					</SplitReveal>

					{intro ? (
						<Reveal onLoad delay={0.45}>
							<p className="mt-2 max-w-md text-lg leading-relaxed font-light text-sage-200">
								{intro}
							</p>
						</Reveal>
					) : null}

					{links.length ? (
						<Reveal
							onLoad
							delay={0.6}
							className="flex flex-wrap items-center gap-6"
						>
							{links.map((action) => (
								<Button
									key={action.key ?? action.href}
									href={action.href}
									variant={action.variant}
									arrow={action.variant === 'link'}
									onDark
									{...action.attrs}
								>
									{action.label}
								</Button>
							))}
						</Reveal>
					) : null}
				</div>

				<HeroPhoto image={photo} />
			</Container>
		</section>
	);
}
