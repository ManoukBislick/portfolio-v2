import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { cn } from '@/lib/utils';

const sizes = {
	lead: 'text-lg leading-relaxed text-sage-800',
	base: 'text-base leading-relaxed text-sage-800',
	sm: 'text-sm leading-relaxed text-sage-700',
};

export type TextSize = keyof typeof sizes;

export interface TextProps extends ComponentPropsWithoutRef<'p'> {
	as?: ElementType;
	size?: TextSize;
}

export default function Text({
	as: Element = 'p',
	size = 'base',
	className,
	children,
	...rest
}: TextProps) {
	return (
		<Element className={cn(sizes[size], className)} {...rest}>
			{children}
		</Element>
	);
}
