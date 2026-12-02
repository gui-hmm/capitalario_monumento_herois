import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { existsSync, readFileSync } from 'node:fs';

export default defineConfig(({ command }) => {
	if (command === 'serve' && existsSync('config.local.json')) {
		const localConfig: Record<string, unknown> = JSON.parse(readFileSync('config.local.json', 'utf8'));
		for (const [key, value] of Object.entries(localConfig)) {
			if (typeof value !== 'string') throw new Error(`O valor de ${key} deve ser uma string.`);
			if (process.env[key] === undefined) process.env[key] = value;
		}
	}

	return { plugins: [tailwindcss(), sveltekit()] };
});
