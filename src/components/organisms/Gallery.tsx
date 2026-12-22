'use client';

import { useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent, PointerEvent } from 'react';
import type { ImageData } from '@/types/content';
import { cn, imageSize } from '@/lib/utils';
import { Picture } from '@/components/atoms';
import { Lightbox } from '@/components/molecules';
import Reveal from '@/components/animations/Reveal';

/** Width / height of the first image, kept between portrait-ish and very wide. */
function frameRatio(list: ImageData[]): number {
	const size = imageSize(list[0]?.src);
	const ratio = size ? size.width / size.height : 16 / 10;
	return Math.min(Math.max(ratio, 1.2), 2.2);
}

/** A tiny, blurred version of a Storyblok image, shown while the real one loads. */
function placeholderOf(src: string): string | undefined {
	if (
		!/^https:\/\/a(-[a-z]+)?\.storyblok\.com\//.test(src) ||
		/\.svg/.test(src)
	)
		return undefined;
	return `${src}/m/40x0/filters:blur(8):quality(40)`;
}

function Arrow({ direction }: { direction: 'previous' | 'next' }) {
	return (
		<svg
			width="18"
			height="18"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			aria-hidden="true"
		>
			<path d={direction === 'next' ? 'M9 6l6 6-6 6' : 'M15 6l-6 6 6 6'} />
		</svg>
	);
}

interface SlideProps {
	image: ImageData;
	active: boolean;
	/** Next to the active slide, so it is loaded before you get there. */
	near: boolean;
	label: string;
	onClick: () => void;
}

/**
 * One slide. The active one opens the lightbox, the others slide into the middle.
 * While the image loads you see a soft, blurred version that the sharp one fades over.
 */
function Slide({ image, active, near, label, onClick }: SlideProps) {
	const [loaded, setLoaded] = useState(false);
	const placeholder = placeholderOf(image.src);

	return (
		<button
			type="button"
			onClick={onClick}
			aria-label={label}
			aria-current={active ? 'true' : undefined}
			tabIndex={active ? 0 : -1}
			style={{
				backgroundImage: placeholder ? `url("${placeholder}")` : undefined,
			}}
			className={cn(
				'relative aspect-(--ratio) w-(--slide) shrink-0 overflow-hidden rounded-2xl bg-sage-100 bg-cover bg-top shadow-[0_40px_70px_-44px_rgba(22,32,25,0.6)] transition-[scale,opacity] duration-900 ease-[var(--ease-calm)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-600 motion-reduce:transition-none',
				active
					? 'cursor-zoom-in'
					: 'scale-[0.86] cursor-pointer opacity-40 hover:opacity-60',
			)}
		>
			<Picture
				image={image}
				fill
				sizes="(min-width: 1024px) 760px, 74vw"
				loading={near ? 'eager' : 'lazy'}
				onLoad={() => setLoaded(true)}
				className={cn(
					'object-top transition-opacity duration-700',
					loaded ? 'opacity-100' : 'opacity-0',
				)}
			/>
		</button>
	);
}

export interface GalleryProps {
	/** Empty image fields can come through as null; they are skipped. */
	images?: Array<ImageData | null>;
	className?: string;
}

/**
 * A carousel that shows one image at a time, large in the middle, with its
 * neighbours smaller and faded at the sides. Browse with the arrows, by clicking
 * a neighbour, with the arrow keys or by swiping. Click the middle image to see
 * it larger in the lightbox.
 */
export default function Gallery({ images = [], className }: GalleryProps) {
	const [active, setActive] = useState(0);
	const [open, setOpen] = useState(false);
	const swipeStart = useRef<number | null>(null);
	const list = images.filter((image): image is ImageData =>
		Boolean(image?.src),
	);
	if (!list.length) return null;

	const count = list.length;
	const go = (index: number) => setActive((index + count) % count);
	const current = list[active];
	const pad = (n: number) => String(n).padStart(2, '0');

	const onKeyDown = (event: KeyboardEvent) => {
		if (event.key === 'ArrowRight') go(active + 1);
		else if (event.key === 'ArrowLeft') go(active - 1);
		else return;
		event.preventDefault();
	};
	const onPointerDown = (event: PointerEvent) => {
		swipeStart.current = event.clientX;
	};
	const onPointerUp = (event: PointerEvent) => {
		if (swipeStart.current === null) return;
		const distance = event.clientX - swipeStart.current;
		swipeStart.current = null;
		if (Math.abs(distance) > 50) go(active + (distance < 0 ? 1 : -1));
	};

	return (
		<section
			aria-roledescription="carousel"
			aria-label="Gallery"
			onKeyDown={onKeyDown}
			className={cn('overflow-hidden py-12 sm:py-20', className)}
			style={
				{
					'--ratio': frameRatio(list),
					'--slide': 'min(760px, 74vw)',
					'--gap': 'clamp(0.75rem, 3vw, 2.5rem)',
					'--active': active,
				} as CSSProperties
			}
		>
			<Reveal>
				{/* The track starts at the middle and moves one slide plus gap per step. */}
				<div
					onPointerDown={onPointerDown}
					onPointerUp={onPointerUp}
					onPointerCancel={() => (swipeStart.current = null)}
					className="relative left-1/2 flex w-max touch-pan-y items-center gap-(--gap) transition-transform duration-900 ease-[var(--ease-calm)] motion-reduce:transition-none"
					style={{
						transform:
							'translateX(calc(var(--slide) / -2 - var(--active) * (var(--slide) + var(--gap))))',
					}}
				>
					{list.map((image, index) => (
						<Slide
							key={image.src}
							image={image}
							active={index === active}
							near={
								Math.min(
									Math.abs(index - active),
									count - Math.abs(index - active),
								) <= 1
							}
							label={
								index === active
									? `View larger: ${image.alt || `image ${index + 1}`}`
									: `Show image ${index + 1} of ${count}`
							}
							onClick={() => (index === active ? setOpen(true) : go(index))}
						/>
					))}
				</div>

				{count > 1 ? (
					<div className="mt-10 flex items-center justify-center gap-6 px-5">
						<button
							type="button"
							onClick={() => go(active - 1)}
							aria-label="Previous image"
							className="grid size-12 shrink-0 place-items-center rounded-full border border-sage-200 text-sage-600 transition-colors hover:border-sage-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-600"
						>
							<Arrow direction="previous" />
						</button>
						<p
							aria-live="polite"
							className="min-w-0 flex-1 text-center text-sm text-sage-600 sm:max-w-xs sm:flex-none sm:basis-xs"
						>
							<span className="mr-2.5 text-sage-400">
								{pad(active + 1)} / {pad(count)}
							</span>
							{current.caption || current.alt}
						</p>
						<button
							type="button"
							onClick={() => go(active + 1)}
							aria-label="Next image"
							className="grid size-12 shrink-0 place-items-center rounded-full bg-sage-950 text-cream-50 transition-colors hover:bg-sage-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage-600"
						>
							<Arrow direction="next" />
						</button>
					</div>
				) : null}
			</Reveal>

			<Lightbox
				images={list}
				index={active}
				open={open}
				onChange={setActive}
				onClose={() => setOpen(false)}
			/>
		</section>
	);
}
