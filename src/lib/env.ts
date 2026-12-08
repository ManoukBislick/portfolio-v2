/** Read an environment variable, ignoring empty values and `<PLACEHOLDERS>` from .env.example. */
export function env(name: string): string | undefined {
	const value = process.env[name]?.trim();
	if (!value || /^<.*>$/.test(value)) return undefined;
	return value;
}
