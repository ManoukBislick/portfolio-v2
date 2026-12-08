'use client';

import { useRef } from 'react';
import type { ReactNode } from 'react';
import { gsap, useGSAP, MOTION_OK, markGsapReady } from './gsap';

export interface PageTransitionProps {
	children?: ReactNode;
}

/** Soft fade-and-rise every time a new page mounts. */
export default function PageTransition({ children }: PageTransitionProps) {
	const ref = useRef<HTMLDivElement>(null);

	useGSAP(
		() => {
			markGsapReady();
			const el = ref.current;
			if (!el) return;
			const mm = gsap.matchMedia();
			mm.add(MOTION_OK, () => {
				gsap.fromTo(
					el,
					{ opacity: 0, y: 14 },
					{
						opacity: 1,
						y: 0,
						duration: 1,
						ease: 'power2.out',
						clearProps: 'transform',
					},
				);
			});
			mm.add('(prefers-reduced-motion: reduce)', () => {
				gsap.set(el, { opacity: 1 });
			});
			return () => mm.revert();
		},
		{ scope: ref },
	);

	return (
		<div ref={ref} data-page="">
			{children}
		</div>
	);
}
