import type {
	ButtonHTMLAttributes,
	HTMLAttributes,
	HTMLAttributeAnchorTarget,
} from 'react';
import Link from 'next/link';
import { cn, isExternal } from '@/lib/utils';
import type { ButtonStyle } from '@/types/storyblok';

const variants: Record<ButtonStyle, string> = {
	primary:
		'group inline-flex items-center gap-2 rounded-md bg-sage-800 px-5 py-3 text-sm font-medium text-cream-50 transition-colors duration-300 hover:bg-sage-950',
	secondary:
		'group inline-flex items-center gap-2 rounded-md border border-sage-900/20 px-5 py-3 text-sm font-medium text-sage-900 transition-colors duration-300 hover:border-sage-900/50 hover:bg-sage-50',
	link: 'group inline-flex items-center gap-1.5 text-sm font-medium text-sage-900 decoration-sage-300 underline-offset-[6px] transition-colors duration-300 hover:decoration-sage-800',
};

/** The same three flavours for use on a dark green background. */
const darkVariants: Record<ButtonStyle, string> = {
	primary:
		'group inline-flex items-center gap-2 rounded-md bg-cream-50 px-5 py-3 text-sm font-medium text-sage-950 transition-colors duration-300 hover:bg-sage-200',
	secondary:
		'group inline-flex items-center gap-2 rounded-md border border-cream-50/30 px-5 py-3 text-sm font-medium text-cream-50 transition-colors duration-300 hover:border-cream-50/60 hover:bg-cream-50/5',
	link: 'group inline-flex items-center gap-1.5 text-sm font-medium text-sage-100 decoration-sage-500 underline-offset-[6px] transition-colors duration-300 hover:text-cream-50 hover:decoration-cream-50',
};

/**
 * Renders a Next <Link>, an <a> (external URLs) or a <button> (no `href`),
 * so it takes the attributes those three share, plus a few of each.
 */
export interface ButtonProps extends HTMLAttributes<HTMLElement> {
	href?: string;
	variant?: ButtonStyle;
	arrow?: boolean;
	onDark?: boolean;
	/** Only used by links. */
	target?: HTMLAttributeAnchorTarget;
	rel?: string;
	download?: boolean | string;
	/** Only used by buttons. */
	type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
	disabled?: boolean;
}

/**
 * Links and buttons in three flavours: a solid button, an outlined one and a text link.
 * The button itself stays put on hover; only the colour changes and the arrow nudges.
 * Pass `onDark` when it sits on a dark green background.
 */
export default function Button({
	href,
	variant = 'primary',
	arrow = false,
	onDark = false,
	className,
	children,
	...rest
}: ButtonProps) {
	const classes = cn((onDark ? darkVariants : variants)[variant], className);
	const content = (
		<>
			{children}
			{arrow ? (
				<span
					aria-hidden="true"
					className="transition-transform duration-500 ease-[var(--ease-calm)] group-hover:translate-x-1"
				>
					→
				</span>
			) : null}
		</>
	);

	if (href && isExternal(href)) {
		return (
			<a
				href={href}
				className={classes}
				target="_blank"
				rel="noopener noreferrer"
				{...rest}
			>
				{content}
			</a>
		);
	}
	if (href) {
		return (
			<Link href={href} className={classes} {...rest}>
				{content}
			</Link>
		);
	}
	return (
		<button type="button" className={classes} {...rest}>
			{content}
		</button>
	);
}
