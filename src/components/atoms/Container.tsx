import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { cn } from '@/lib/utils';

export interface ContainerProps extends ComponentPropsWithoutRef<'div'> {
	as?: ElementType;
	narrow?: boolean;
}

export default function Container({
	as: Tag = 'div',
	narrow = false,
	className,
	children,
	...rest
}: ContainerProps) {
	return (
		<Tag
			className={cn(narrow ? 'container-narrow' : 'container-page', className)}
			{...rest}
		>
			{children}
		</Tag>
	);
}
