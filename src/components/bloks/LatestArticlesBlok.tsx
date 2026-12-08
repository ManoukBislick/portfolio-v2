import { storyblokEditable } from '@storyblok/react/rsc';
import { getArticles } from '@/lib/content';
import { LatestArticles } from '@/components/organisms';
import type {
	BlokProps,
	LatestArticlesBlok as LatestArticlesBlokData,
} from '@/types/storyblok';

export default async function LatestArticlesBlok({
	blok,
}: BlokProps<LatestArticlesBlokData>) {
	const articles = await getArticles();
	return (
		<LatestArticles
			attrs={storyblokEditable(blok)}
			title={blok.title}
			linkLabel={blok.link_label}
			articles={articles.slice(0, Number.parseInt(String(blok.count), 10) || 3)}
		/>
	);
}
