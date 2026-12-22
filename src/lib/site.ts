import type { SocialIconName } from '@/components/atoms/SocialIcon';

export interface NavItem {
	label: string;
	href: string;
}

export interface Social {
	label: string;
	href: string;
	icon: SocialIconName;
}

/**
 * Global site settings. All page content (texts and projects) is in Storyblok.
 */
export const site: {
	name: string;
	role: string;
	description: string;
	url: string;
	nav: NavItem[];
	socials: Social[];
} = {
	name: 'Manouk Bislick',
	role: 'Frontend developer',
	description:
		'Manouk Bislick is a frontend developer in the Netherlands. Projects built with CSS, React, Next.js and AI.',
	url:
		process.env.NEXT_PUBLIC_SITE_URL ||
		(process.env.VERCEL_PROJECT_PRODUCTION_URL
			? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
			: 'http://localhost:3000'),
	nav: [
		{ label: 'Home', href: '/' },
		{ label: 'About', href: '/about' },
		{ label: 'Projects', href: '/projects' },
	],
	// Shown in the footer. Replace the LinkedIn URL with your own profile, or remove it.
	// `icon` matches a key in the SocialIcon atom (src/components/atoms/SocialIcon.tsx).
	socials: [
		{
			label: 'GitHub',
			href: 'https://github.com/ManoukBislick',
			icon: 'github',
		},
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
	],
};
