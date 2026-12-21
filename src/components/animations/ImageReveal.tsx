'use client';

import { useRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { cn } from '@/lib/utils';
import { gsap, ScrollTrigger, useGSAP, MOTION_OK, markGsapReady } from './gsap';

export interface ImageRevealProps extends Omit<
	ComponentPropsWithoutRef<'div'>,
	'onLoad'
> {
	delay?: number;
	duration?: number;
	/** Play right away instead of when it scrolls into view. */
	onLoad?: boolean;
	/** ScrollTrigger start position. */
	start?: string;
}

/**
 * Resolves once the image inside is fully loaded and decoded, so the reveal never
 * shows a half-drawn photo. Gives up after `timeout` ms so a slow image can't block it.
 */
function imageReady(el: HTMLElement, timeout = 4000): Promise<void> {
	const img = el.querySelector('img');
	if (!img) return Promise.resolve();
	const loaded =
		img.complete && img.naturalWidth > 0
			? Promise.resolve()
			: new Promise<void>((resolve) => {
					img.addEventListener('load', () => resolve(), { once: true });
					img.addEventListener('error', () => resolve(), { once: true });
				});
	const decoded = loaded.then(() => img.decode().catch(() => undefined));
	const late = new Promise<void>((resolve) => setTimeout(resolve, timeout));
	return Promise.race([decoded, late]);
}

/**
 * Unveils an image from the bottom up while it settles from a slight zoom —
 * like a curtain being drawn open slowly. It waits until the image has loaded.
 */
export default function ImageReveal({
	children,
	className,
	delay = 0,
	duration = 1.8,
	onLoad = false,
	start = 'top 85%',
	...rest
}: ImageRevealProps) {
	const ref = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			markGsapReady();
			const el = ref.current;
			if (!el) return;
			const inner = el.firstElementChild;
			const mm = gsap.matchMedia();

			mm.add(MOTION_OK, () => {
				gsap.set(el, { autoAlpha: 1 });
				// Built paused: the starting state (hidden, zoomed in) applies right away.
				const tl = gsap.timeline({ paused: true });
				tl.fromTo(
					el,
					{ clipPath: 'inset(100% 0% 0% 0%)' },
					{
						clipPath: 'inset(0% 0% 0% 0%)',
						duration,
						ease: 'expo.inOut',
						// Remove the clip afterwards so rounded corners and shadows render normally.
						clearProps: 'clipPath',
					},
				);
				if (inner) {
					tl.fromTo(
						inner,
						{ scale: 1.25 },
						{ scale: 1, duration: duration + 0.6, ease: 'expo.out' },
						0,
					);
				}

				let active = true;
				const play = () =>
					imageReady(el).then(() => {
						if (active) gsap.delayedCall(delay, () => active && tl.play());
					});
				if (onLoad) play();
				else
					ScrollTrigger.create({
						trigger: el,
						start,
						once: true,
						onEnter: play,
					});

				return () => {
					active = false;
				};
			});

			return () => mm.revert();
		},
		{ scope: ref },
	);

	return (
		<div
			ref={ref}
			data-reveal=""
			// `isolate` keeps the rounded corners clipping the zooming image in every browser.
			className={cn('isolate overflow-hidden', className)}
			{...rest}
		>
			{children}
		</div>
	);
}
