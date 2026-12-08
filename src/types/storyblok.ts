/**
 * The shape of the content that comes out of Storyblok, one type per component.
 * These follow the fields in scripts/storyblok/schema.ts: change both together.
 */
import type {
	ISbStoryData,
	SbBlokData,
	StoryblokRichTextNode,
} from '@storyblok/react/rsc';

export type { ISbStoryData, SbBlokData };

/** A rich text field: a document node with nested content. */
export type RichTextDoc = StoryblokRichTextNode;

/** An image or file field. Empty fields come back with `filename` empty or null. */
export interface StoryblokAsset {
	id?: number | null;
	filename?: string | null;
	alt?: string | null;
	title?: string | null;
	focus?: string | null;
	name?: string;
}

/** A link field (multilink): a page on this site, an external URL or an email address. */
export interface StoryblokLink {
	id?: string;
	linktype?: 'story' | 'url' | 'email' | 'asset';
	url?: string;
	cached_url?: string;
	email?: string;
	anchor?: string;
	target?: '_blank' | '_self';
	story?: { full_slug?: string; slug?: string; name?: string };
}

/** Storyblok returns number fields as strings. */
type NumberField = string | number;

// Items ---------------------------------------------------------------------

export type ButtonStyle = 'primary' | 'secondary' | 'link';

export interface ButtonBlok extends SbBlokData {
	component: 'button';
	label?: string;
	link?: StoryblokLink;
	style?: ButtonStyle;
}

export interface TimelineItemBlok extends SbBlokData {
	component: 'timeline_item';
	period?: string;
	title?: string;
	place?: string;
	description?: string;
}

// Sections ------------------------------------------------------------------

export interface HeroBlok extends SbBlokData {
	component: 'hero';
	eyebrow?: string;
	headline?: string;
	intro?: string;
	images?: StoryblokAsset[];
	buttons?: ButtonBlok[];
}

export interface PageHeroBlok extends SbBlokData {
	component: 'page_hero';
	title?: string;
	intro?: string;
}

export interface TextImageBlok extends SbBlokData {
	component: 'text_image';
	title?: string;
	body?: RichTextDoc;
	image?: StoryblokAsset;
	caption?: string;
	reverse?: boolean;
}

export interface RichTextBlok extends SbBlokData {
	component: 'rich_text';
	body?: RichTextDoc;
}

export interface TimelineBlok extends SbBlokData {
	component: 'timeline';
	title?: string;
	intro?: string;
	items?: TimelineItemBlok[];
}

export interface FeaturedProjectsBlok extends SbBlokData {
	component: 'featured_projects';
	title?: string;
	intro?: string;
	/** Picked projects: story uuids, or story objects when resolved. */
	projects?: Array<string | { uuid?: string }>;
	count?: NumberField;
	link_label?: string;
}

export interface LatestArticlesBlok extends SbBlokData {
	component: 'latest_articles';
	title?: string;
	count?: NumberField;
	link_label?: string;
}

export interface ProjectGridBlok extends SbBlokData {
	component: 'project_grid';
}

export interface ArticleListBlok extends SbBlokData {
	component: 'article_list';
	empty_text?: string;
}

export type SectionBlok =
	| HeroBlok
	| PageHeroBlok
	| TextImageBlok
	| RichTextBlok
	| TimelineBlok
	| FeaturedProjectsBlok
	| LatestArticlesBlok
	| ProjectGridBlok
	| ArticleListBlok;

// Content types ---------------------------------------------------------------

export interface PageContent extends SbBlokData {
	component: 'page';
	body?: SectionBlok[];
	seo_title?: string;
	seo_description?: string;
}

export interface ProjectContent extends SbBlokData {
	component: 'project';
	title?: string;
	summary?: string;
	cover?: StoryblokAsset;
	year?: string;
	role?: string;
	client?: string;
	stack?: string;
	tags?: string;
	url?: StoryblokLink;
	featured?: boolean;
	order?: NumberField;
	body?: RichTextDoc;
	gallery?: StoryblokAsset[];
	seo_description?: string;
}

export interface ArticleContent extends SbBlokData {
	component: 'article';
	title?: string;
	date?: string;
	excerpt?: string;
	tags?: string;
	cover?: StoryblokAsset;
	body?: RichTextDoc;
	seo_description?: string;
}

export type StoryContent = PageContent | ProjectContent | ArticleContent;

/** A story with typed content. */
export type Story<C extends SbBlokData = StoryContent> = ISbStoryData<C>;

/** Props every blok component gets from Storyblok. */
export interface BlokProps<B extends SbBlokData> {
	blok: B;
}
