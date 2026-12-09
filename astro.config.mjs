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
	markdown: {
		shikiConfig: {
			theme: 'vesper',
			wrap: false,
		},
	},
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
					background: '#0f1011',
					primaryColor: '#1e1f3a',
					primaryTextColor: '#f7f8f8',
					primaryBorderColor: '#5e6ad2',
					lineColor: '#62666d',
					secondaryColor: '#16171a',
					tertiaryColor: '#08090a',
					noteBkgColor: '#16171a',
					noteTextColor: '#b4bcd0',
					noteBorderColor: '#2a2b2f',
					actorBkg: '#0f1011',
					actorBorder: '#2a2b2f',
					actorTextColor: '#f7f8f8',
					signalColor: '#b4bcd0',
					signalTextColor: '#f7f8f8',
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
				themes: ['vesper'],
				styleOverrides: {
					borderRadius: '6px',
					borderColor: '#1f2023',
					codeBackground: '#16171a',
					frames: {
						frameBoxShadowCssValue: 'none',
						editorBackground: '#16171a',
						editorTabBarBackground: '#0f1011',
						terminalBackground: '#16171a',
						terminalTitlebarBackground: '#0f1011',
						tooltipSuccessBackground: '#1e1f3a',
						tooltipSuccessForeground: '#f7f8f8',
					},
				},
			},
			head: [
				{
					tag: 'meta',
					attrs: {
						name: 'theme-color',
						content: '#08090a',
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
