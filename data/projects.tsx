import type { projectProp } from '@/components/Project';

const projects: projectProp[] = [
    {
        image: '/entryplug.png',
        title: 'entryplug',
        description:
            'An event management, ticketing, and door check-in platform built as a Bun monorepo.',
        tags: [
            'typescript',
            'express',
            'better-auth',
            'postgres',
            'next.js',
            'drizzle',
            'bun',
        ],
        githubLink: 'https://github.com/cdhananjay/entryplug',
        liveLink: 'https://entryplug.vercel.app/',
    },
    {
        image: '/shiuli.png',
        title: 'shiuli',
        description:
            'A clean, offline-first todo list app for Android and iOS built with Flutter, Material 3, and SQLite.',
        tags: ['dart', 'flutter', 'material3', 'sqlite'],
        githubLink: 'https://github.com/cdhananjay/shiuli',
    },
    {
        image: '/portfolio.png',
        title: 'this website',
        description:
            'A minimal personal portfolio built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.',
        tags: ['typescript', 'next.js', 'tailwind', 'shadcn'],
        githubLink: 'https://github.com/cdhananjay/portfolio',
        liveLink: 'https://dhananjayc.vercel.app/',
    },
];
export default projects;
export const featuredProjects: projectProp[] = [projects[0], projects[1]];
