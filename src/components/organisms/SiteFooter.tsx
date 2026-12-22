import Link from 'next/link';
import { site } from '@/lib/site';
import { Container, SocialIcon } from '@/components/atoms';

/** Compact dark green footer, centred: the page links, social links and the copyright. No scroll animations: it is always visible. */
export default function SiteFooter() {
	const year = new Date().getFullYear();

	return (
		<footer className="relative mt-20 overflow-hidden rounded-t-[2rem] bg-sage-950 text-cream-100 sm:mt-28 sm:rounded-t-[2.5rem]">
			<Container className="flex flex-col items-center gap-7 py-10 text-center sm:py-12">
				<nav aria-label="Footer" className="text-sm">
					<ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
						{site.nav.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									className="link-underline text-cream-100 hover:text-cream-50"
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>

				<ul className="flex items-center gap-3">
					{site.socials.map((link) => (
						<li key={link.href}>
							<a
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={link.label}
								className="flex size-11 items-center justify-center rounded-full border border-cream-50/20 text-cream-50 transition-colors duration-500 hover:border-cream-50 hover:bg-cream-50 hover:text-sage-950"
							>
								<SocialIcon name={link.icon} className="size-[1.125rem]" />
							</a>
						</li>
					))}
				</ul>

				<p className="w-full border-t border-cream-50/10 pt-6 text-xs text-sage-300">
					© {year} {site.name}
				</p>
			</Container>
		</footer>
	);
}
