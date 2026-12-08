import type { ReactElement } from 'react';

const icons = {
	github: (
		<path
			fillRule="evenodd"
			clipRule="evenodd"
			d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.071 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.833.09-.647.35-1.088.636-1.339-2.221-.253-4.556-1.113-4.556-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.115 2.504.338 1.909-1.295 2.747-1.026 2.747-1.026.546 1.378.202 2.397.1 2.65.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.31.678.921.678 1.856 0 1.34-.012 2.421-.012 2.751 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
		/>
	),
	linkedin: (
		<path d="M6.94 5a1.94 1.94 0 1 1-3.88 0 1.94 1.94 0 0 1 3.88 0ZM3.28 8.75h3.32V21H3.28V8.75Zm5.64 0h3.18v1.68h.045c.443-.84 1.524-1.726 3.137-1.726C18.75 8.704 20 10.63 20 13.63V21h-3.32v-6.63c0-1.582-.028-3.617-2.204-3.617-2.207 0-2.546 1.724-2.546 3.503V21H8.92V8.75Z" />
	),
} satisfies Record<string, ReactElement>;

export type SocialIconName = keyof typeof icons;

interface SocialIconProps {
	name: SocialIconName;
	className?: string;
}

/** Brand glyphs for the footer's social links. `name` is a key of `icons` (e.g. 'github'). */
export default function SocialIcon({ name, className }: SocialIconProps) {
	const path = icons[name];
	if (!path) return null;

	return (
		<svg
			viewBox="0 0 24 24"
			fill="currentColor"
			aria-hidden="true"
			className={className}
		>
			{path}
		</svg>
	);
}
