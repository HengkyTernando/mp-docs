// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import mermaid from 'astro-mermaid';

// https://astro.build/config
export default defineConfig({
	output: 'static',
	// TODO: Update site URL to your final Cloudflare Pages or custom domain
	site: 'https://mp-docs.pages.dev',
	vite: {
		plugins: [tailwindcss()],
	},
	integrations: [
		// Keep mermaid before starlight so diagram fences transform before Expressive Code
		mermaid({
			theme: 'dark',
			autoTheme: false,
			mermaidConfig: {
				theme: 'base',
				themeVariables: {
					darkMode: true,
					background: '#161b22',
					primaryColor: '#164e63',
					primaryTextColor: '#e6edf3',
					primaryBorderColor: '#22d3ee',
					lineColor: '#22d3ee',
					secondaryColor: '#1c2128',
					tertiaryColor: '#0d1117',
					noteBkgColor: '#1c2128',
					noteTextColor: '#e6edf3',
					noteBorderColor: '#30363d',
					actorBkg: '#161b22',
					actorBorder: '#22d3ee',
					actorTextColor: '#e6edf3',
					signalColor: '#e6edf3',
					signalTextColor: '#e6edf3',
				},
			},
		}),
		icon(),
		starlight({
			title: 'Mp',
			description:
				'Documentation for Mp — a modern, offline-first music player for Android built with Kotlin, Jetpack Compose, and Media3.',
			favicon: '/favicon.svg',
			logo: {
				src: './src/assets/mp-logo.svg',
				alt: 'Mp logo',
			},
			// TODO: Point editLink to the final docs folder/repository branch if moved
			editLink: {
				baseUrl: 'https://github.com/HengkyTernando/Mp/edit/main/docs/',
			},
			lastUpdated: true,
			pagination: true,
			pagefind: true,
			tableOfContents: {
				minHeadingLevel: 2,
				maxHeadingLevel: 3,
			},
			expressiveCode: {
				themes: ['github-dark-default'],
				styleOverrides: {
					borderRadius: '6px',
					borderColor: '#30363d',
					codeBackground: '#161b22',
					frames: {
						frameBoxShadowCssValue: 'none',
						editorBackground: '#161b22',
						editorTabBarBackground: '#1c2128',
						terminalBackground: '#161b22',
						terminalTitlebarBackground: '#1c2128',
						tooltipSuccessBackground: '#164e63',
						tooltipSuccessForeground: '#22d3ee',
					},
				},
			},
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'theme-color',
						content: '#0d1117',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:type',
						content: 'website',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:site_name',
						content: 'Mp — Offline Music Player Docs',
					},
				},
				{
					tag: 'meta',
					attrs: {
						property: 'og:image',
						content: 'https://mp-docs.pages.dev/og-image.svg',
					},
				},
				{
					tag: 'meta',
					attrs: {
						name: 'twitter:card',
						content: 'summary_large_image',
					},
				},
			],
			customCss: ['./src/styles/custom.css'],
			components: {
				Header: './src/components/Header.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/EmptyThemeSelect.astro',
			},
			sidebar: [
				{
					label: '📖 Getting Started',
					collapsed: false,
					items: [
						{ label: 'Introduction', slug: 'getting-started/introduction' },
						{ label: 'Installation', slug: 'getting-started/installation' },
						{ label: 'Build from Source', slug: 'getting-started/build-from-source' },
						{ label: 'First Run', slug: 'getting-started/first-run' },
					],
				},
				{
					label: '✨ Features',
					collapsed: false,
					items: [
						{ label: 'Library', slug: 'features/library' },
						{ label: 'Playback', slug: 'features/playback' },
						{ label: 'Queue & Now Playing', slug: 'features/queue-and-now-playing' },
						{ label: 'Playlists', slug: 'features/playlists' },
						{ label: 'Theme & UI', slug: 'features/theme-and-ui' },
						{ label: 'Supported Audio Formats', slug: 'features/supported-audio-formats' },
						{ label: 'Offline Behavior', slug: 'features/offline-behavior' },
					],
				},
				{
					label: '📘 User Guide',
					collapsed: true,
					items: [
						{ label: 'Scanning Your Library', slug: 'user-guide/scanning-your-library' },
						{ label: 'Creating Playlists', slug: 'user-guide/creating-playlists' },
						{ label: 'Adjusting Theme', slug: 'user-guide/adjusting-theme' },
						{ label: 'FAQ & Troubleshooting', slug: 'user-guide/faq-and-troubleshooting' },
					],
				},
				{
					label: '🛠️ For Developers',
					collapsed: true,
					items: [
						{ label: 'Architecture Overview', slug: 'developers/architecture-overview' },
						{ label: 'Tech Stack', slug: 'developers/tech-stack' },
						{ label: 'Module Structure', slug: 'developers/module-structure' },
						{ label: 'Playback Flow', slug: 'developers/playback-flow' },
						{ label: 'Dependency Injection (Koin)', slug: 'developers/dependency-injection' },
						{ label: 'Code Conventions', slug: 'developers/code-conventions' },
						{ label: 'API Reference (internal)', slug: 'developers/api-reference' },
					],
				},
				{
					label: '🚀 Project',
					collapsed: true,
					items: [
						{ label: 'Changelog', slug: 'project/changelog' },
						{ label: 'Roadmap', slug: 'project/roadmap' },
						{ label: 'Contributing', slug: 'project/contributing' },
						{ label: 'License', slug: 'project/license' },
						{ label: 'Credits', slug: 'project/credits' },
					],
				},
			],
		}),
	],
});
