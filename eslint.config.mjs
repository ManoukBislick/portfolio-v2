import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
	...nextVitals,
	...nextTs,
	{
		rules: {
			// `const { gallery, ...card } = project` leaves out a field on purpose.
			'@typescript-eslint/no-unused-vars': [
				'warn',
				{ ignoreRestSiblings: true },
			],
		},
	},
	globalIgnores([
		'.next/**',
		'out/**',
		'build/**',
		'next-env.d.ts',
		'_to_delete/**',
	]),
]);
