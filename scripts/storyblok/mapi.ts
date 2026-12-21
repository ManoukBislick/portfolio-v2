/**
 * A small client for the Storyblok Management API, used by the setup and blog scripts.
 * Needs STORYBLOK_MANAGEMENT_TOKEN (a personal access token) and STORYBLOK_SPACE_ID,
 * read from .env.local or .env so the scripts run with plain `node` (Node strips the types).
 */
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { STORYBLOK_FOLDER } from '../../src/lib/paths.ts';

/** A story as the Management API returns it. Only the fields the scripts use. */
export interface MapiStory {
	id: number;
	uuid: string;
	name?: string;
	slug?: string;
	full_slug: string;
	published?: boolean;
	unpublished_changes?: boolean;
	content?: { component?: string; body?: unknown[]; [key: string]: unknown };
}

/** The value an asset field expects. */
export interface AssetValue {
	id: number;
	alt: string;
	name: string;
	focus: string;
	title: string;
	source: string;
	filename: string;
	copyright: string;
	fieldtype: 'asset';
	meta_data: Record<string, unknown>;
	is_external_url: boolean;
}

interface MapiAsset {
	id: number;
	filename?: string;
}

/** An error from the Management API, with the HTTP status and the response body. */
export class MapiError extends Error {
	status: number;
	data: unknown;

	constructor(message: string, status: number, data: unknown) {
		super(message);
		this.status = status;
		this.data = data;
	}
}

export interface MapiClient {
	get<T = Record<string, unknown>>(endpoint: string): Promise<T>;
	post<T = Record<string, unknown>>(
		endpoint: string,
		body: unknown,
	): Promise<T>;
	put<T = Record<string, unknown>>(endpoint: string, body: unknown): Promise<T>;
	delete<T = Record<string, unknown>>(endpoint: string): Promise<T>;
	region: string;
	spaceId: string;
}

export function loadEnv(root = process.cwd()): void {
	for (const file of ['.env.local', '.env']) {
		const full = path.join(root, file);
		if (!existsSync(full)) continue;
		for (const line of readFileSync(full, 'utf8').split(/\r?\n/)) {
			const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
			if (!match || process.env[match[1]]) continue;
			process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, '');
		}
	}
}

const HOSTS: Record<string, string> = {
	eu: 'https://mapi.storyblok.com',
	us: 'https://api-us.storyblok.com',
	ca: 'https://api-ca.storyblok.com',
	ap: 'https://api-ap.storyblok.com',
};

const sleep = (ms: number) =>
	new Promise<void>((resolve) => setTimeout(resolve, ms));
const filled = (value: string | undefined): value is string =>
	Boolean(value && !value.startsWith('<'));

export function createClient(): MapiClient {
	loadEnv();
	const token = process.env.STORYBLOK_MANAGEMENT_TOKEN;
	const spaceId = process.env.STORYBLOK_SPACE_ID;
	const region = (process.env.STORYBLOK_REGION || 'eu').toLowerCase();

	if (!filled(token)) {
		throw new Error(
			'STORYBLOK_MANAGEMENT_TOKEN is missing in .env.local. Create one in Storyblok under My account → Personal access tokens.',
		);
	}
	if (!filled(spaceId)) {
		throw new Error(
			'STORYBLOK_SPACE_ID is missing in .env.local. You find it in Storyblok under Settings → Space.',
		);
	}

	const host = process.env.STORYBLOK_MAPI_URL || HOSTS[region] || HOSTS.eu;
	const base = `${host}/v1/spaces/${spaceId}`;

	async function request<T>(
		method: string,
		endpoint: string,
		body?: unknown,
		attempt = 0,
	): Promise<T> {
		const response = await fetch(`${base}${endpoint}`, {
			method,
			headers: {
				Authorization: token as string,
				'Content-Type': 'application/json',
			},
			body: body ? JSON.stringify(body) : undefined,
		});

		// The Management API allows a few requests per second; wait and retry.
		if (response.status === 429 && attempt < 6) {
			await sleep(700 * (attempt + 1));
			return request<T>(method, endpoint, body, attempt + 1);
		}

		const text = await response.text();
		let data: unknown = {};
		try {
			data = text ? JSON.parse(text) : {};
		} catch {
			data = { raw: text };
		}
		if (!response.ok) {
			const hint =
				response.status === 401
					? ' (check STORYBLOK_MANAGEMENT_TOKEN)'
					: response.status === 404 && endpoint === ''
						? ' (check STORYBLOK_SPACE_ID and STORYBLOK_REGION)'
						: '';
			throw new MapiError(
				`${method} ${endpoint || '/'} → ${response.status}${hint}: ${text.slice(0, 300)}`,
				response.status,
				data,
			);
		}
		await sleep(150);
		// The caller states the shape it expects; the API isn't typed.
		return data as T;
	}

	return {
		get: <T>(endpoint: string) => request<T>('GET', endpoint),
		post: <T>(endpoint: string, body: unknown) =>
			request<T>('POST', endpoint, body),
		put: <T>(endpoint: string, body: unknown) =>
			request<T>('PUT', endpoint, body),
		delete: <T>(endpoint: string) => request<T>('DELETE', endpoint),
		region,
		spaceId,
	};
}

/** A story by its full slug, or null. Folders have no trailing slash, start pages do. */
export async function findStory(
	client: MapiClient,
	fullSlug: string,
): Promise<MapiStory | null> {
	const { stories = [] } = await client.get<{ stories?: MapiStory[] }>(
		`/stories?with_slug=${encodeURIComponent(fullSlug)}&per_page=1`,
	);
	return stories[0] ?? null;
}

/** Find or create a folder, at the root of the space or inside `parent`. */
export async function ensureFolder(
	client: MapiClient,
	{
		name,
		slug,
		defaultRoot,
		parent,
	}: {
		name: string;
		slug: string;
		defaultRoot: string;
		parent?: Pick<MapiStory, 'id' | 'full_slug'>;
	},
): Promise<MapiStory> {
	const fullSlug = parent
		? `${parent.full_slug.replace(/\/$/, '')}/${slug}`
		: slug;
	const existing = await findStory(client, fullSlug);
	if (existing) return existing;
	const { story } = await client.post<{ story: MapiStory }>('/stories', {
		story: {
			name,
			slug,
			is_folder: true,
			default_root: defaultRoot,
			parent_id: parent?.id ?? 0,
		},
	});
	return story;
}

/** Find or create the folder that holds all of the site's stories (see src/lib/paths.ts). */
export const ensureSiteFolder = (client: MapiClient) =>
	ensureFolder(client, {
		name: 'Portfolio',
		slug: STORYBLOK_FOLDER,
		defaultRoot: 'page',
	});

/**
 * Upload a file to the asset library (or reuse one with the same name)
 * and return the value an asset field expects.
 */
export async function uploadAsset(
	client: MapiClient,
	{
		file,
		alt = '',
		title = '',
	}: { file: string; alt?: string; title?: string },
): Promise<AssetValue> {
	const filename = path.basename(file);
	const { assets = [] } = await client.get<{ assets?: MapiAsset[] }>(
		`/assets?search=${encodeURIComponent(filename)}&per_page=25`,
	);
	let asset = assets.find((item) => item.filename?.endsWith(`/${filename}`));

	if (!asset) {
		const buffer = readFileSync(file);
		const svgBox = buffer
			.toString('utf8', 0, 2000)
			.match(/viewBox="[\d.]+ [\d.]+ ([\d.]+) ([\d.]+)"/);
		const size = svgBox
			? `${Math.round(Number(svgBox[1]))}x${Math.round(Number(svgBox[2]))}`
			: '';

		const signed = await client.post<{
			id: number;
			post_url: string;
			fields: Record<string, string>;
		}>('/assets', {
			filename,
			size,
			validate_upload: 1,
		});
		const form = new FormData();
		for (const [key, value] of Object.entries(signed.fields))
			form.append(key, value);
		form.append(
			'file',
			new Blob([buffer], {
				type: filename.endsWith('.svg')
					? 'image/svg+xml'
					: 'application/octet-stream',
			}),
			filename,
		);
		const upload = await fetch(signed.post_url, { method: 'POST', body: form });
		if (!upload.ok && upload.status !== 204) {
			throw new Error(`Upload of ${filename} failed with ${upload.status}`);
		}
		await client.get(`/assets/${signed.id}/finish_upload`);
		const loaded = await client.get<MapiAsset & { asset?: MapiAsset }>(
			`/assets/${signed.id}`,
		);
		asset = loaded.asset ?? loaded;
	}

	return {
		id: asset.id,
		alt,
		name: '',
		focus: '',
		title,
		source: '',
		// The Management API sometimes returns the raw S3 address; the site expects a.storyblok.com.
		filename: String(asset.filename).replace(
			/^https?:\/\/s3\.amazonaws\.com\//,
			'https://',
		),
		copyright: '',
		fieldtype: 'asset',
		meta_data: {},
		is_external_url: false,
	};
}
