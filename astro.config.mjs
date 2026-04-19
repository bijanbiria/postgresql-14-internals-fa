// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// https://astro.build/config
export default defineConfig({
	integrations: [
		starlight({
			title: 'کالبدشکافی PostgreSQL 14',
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/bijanbiria/postgresql-14-internals-fa' }],
			locales: {
				root: {
					label: 'Persian',
					lang: 'fa',
					dir: 'rtl'
				},
			},
			sidebar: [
				{
					label: 'مقدمه',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'درباره کتاب', slug: 'about-this-book/example' },
					],
				},
				{
					label: 'Guides',
					items: [
						// Each item here is one entry in the navigation menu.
						{ label: 'Example Guide', slug: 'guides/example' },
					],
				},
				{
					label: 'Reference',
					autogenerate: { directory: 'reference' },
				},
			],
			customCss: [
					'./src/assets/fonts/shabnam/font-face.css',
					'./src/assets/styles/custom.css',
				],
		}),
	],
});
