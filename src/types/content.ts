/**
 * Content as the components use it, after src/lib/content.ts has turned
 * Storyblok stories into plain props.
 */
import type { ButtonStyle } from './storyblok';

/** An image for the Picture atom. `position` is a CSS object-position for the focal point. */
export interface ImageData {
	src: string;
	alt: string;
	position?: string;
	caption?: string;
}

/** Attributes from storyblokEditable(), so the Visual Editor can find a blok. */
export type EditableAttrs = Record<string, string | undefined>;

/** A button or link, as passed to sections such as the Hero. */
export interface Action {
	key?: string;
	label: string;
	href: string;
	variant?: ButtonStyle;
	attrs?: EditableAttrs;
}

export interface Project {
	id: string;
	slug: string;
	href: string;
	title: string;
	summary: string;
	cover: ImageData | null;
	year: string;
	role: string;
	client: string;
	stack: string[];
	tags: string[];
	url: string | null;
	featured: boolean;
	order: number;
	gallery: ImageData[];
	seoDescription: string;
	draft: boolean;
}

/** A project without its gallery, for cards. */
export type ProjectCardData = Omit<Project, 'gallery'>;

export interface Article {
	id: string;
	slug: string;
	href: string;
	title: string;
	excerpt: string;
	cover: ImageData | null;
	dateISO: string;
	date: string;
	readingTime: number;
	tags: string[];
	seoDescription: string;
	draft: boolean;
}
