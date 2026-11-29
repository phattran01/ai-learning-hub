// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages project site: https://phattran01.github.io/ai-learning-hub/
// `base` must match the repository name, or every asset and link 404s on Pages.
export default defineConfig({
	site: 'https://phattran01.github.io',
	base: '/ai-learning-hub',
	integrations: [
		starlight({
			title: 'AI Learning Hub',
			description: 'Animated, hands-on lessons for using Claude well, tailored to a data engineer.',
			social: [
				{ icon: 'github', label: 'GitHub', href: 'https://github.com/phattran01/ai-learning-hub' },
			],
			customCss: ['./src/styles/custom.css'],
			lastUpdated: true,
			sidebar: [
				{ label: 'Start here', slug: 'start-here' },
				{ label: 'Learning pathway', slug: 'pathway' },
				// Course groups are listed explicitly so they appear in track order
				// (autogenerate would sort the course folders alphabetically).
				// /learn-add and /learn-build add a group here when they create a course.
				{
					label: 'Courses',
					items: [
						{ label: 'Course catalog', slug: 'courses' },
						{
							label: '0. Foundations',
							collapsed: true,
							items: [{ autogenerate: { directory: 'courses/foundations' } }],
						},
						{
							label: '1. Claude Code workflows',
							collapsed: true,
							items: [{ autogenerate: { directory: 'courses/claude-code-workflows' } }],
						},
					],
				},
				{
					label: 'Build journal',
					collapsed: true,
					items: [{ autogenerate: { directory: 'journal' } }],
				},
			],
		}),
	],
});
