import type { Article, EditableAttrs } from '@/types/content';
import { cn } from '@/lib/utils';
import { Button, Container } from '@/components/atoms';
import { SectionHeader } from '@/components/molecules';
import ArticleList from './ArticleList';

export interface LatestArticlesProps {
	title?: string;
	linkLabel?: string;
	articles?: Article[];
	attrs?: EditableAttrs;
	className?: string;
}

/** The most recent blog posts, for the homepage. */
export default function LatestArticles({
	title,
	linkLabel,
	articles = [],
	attrs,
	className,
}: LatestArticlesProps) {
	if (!articles.length) return null;

	return (
		<section className={cn('py-12 sm:py-16', className)} {...attrs}>
			<Container>
				<SectionHeader
					title={title}
					action={
						linkLabel ? (
							<Button href="/blog" variant="link" arrow>
								{linkLabel}
							</Button>
						) : null
					}
				/>
				<ArticleList articles={articles} className="mt-2" />
			</Container>
		</section>
	);
}
