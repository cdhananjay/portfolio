# Portfolio

A minimal personal portfolio built with Next.js, TypeScript, Tailwind CSS, and shadcn/ui.

Live site: [dhananjayc.vercel.app](https://dhananjayc.vercel.app/)

![Portfolio screenshot](public/portfolio.png)

## Features

- **Home page:** Bio with dynamically calculated age, resume link, social links, education tab, and featured project(s).
- **Projects page (`/projects`):** Responsive grid of projects with tags, preview images, GitHub links, and live links.
- **Dark / light mode:** Defaults to dark mode with system theme support via `next-themes`.
- **Optional sections:** Routes for `/posts`, `/poems`, and `/pics` are implemented and can be toggled on in the navbar and home page.
- **Centralized content:** Profile info, education, projects, posts, and poems live in typed files under `data/`.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router)
- **UI:** [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) (Radix UI primitives), [Lucide](https://lucide.dev/) icons
- **Theming:** [`next-themes`](https://github.com/pacocoursey/next-themes)
- **Fonts:** Geist Sans & Geist Mono via `next/font/google`
- **Language & Tooling:** TypeScript, ESLint, Prettier

## Getting Started

```bash
git clone https://github.com/cdhananjay/portfolio.git
cd portfolio

# Install dependencies
bun install

# Start the development server
bun dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `dev` | Start the Next.js development server |
| `build` | Create a production build |
| `start` | Run the production server |
| `lint` | Run ESLint |

## Project Structure

```text
app/
├── layout.tsx          # Root layout, Geist fonts, ThemeProvider, Navbar, Footer
├── page.tsx            # Home page (bio, education tabs, featured projects)
├── not-found.tsx       # Custom 404 page
├── projects/page.tsx   # All projects grid
├── posts/page.tsx      # Posts page (currently hidden from navbar)
├── poems/page.tsx      # Poems page (currently hidden from navbar)
└── pics/page.tsx       # Masonry photo gallery reading from public/pics/
components/
├── ui/                 # shadcn/ui primitives (avatar, badge, button, card, tabs)
├── Navbar.tsx          # Sticky top navigation bar and theme toggle
├── Footer.tsx          # Footer with social links
├── Project.tsx         # Project card component
├── Post.tsx            # Post card component
├── Poem.tsx            # Poem card component
├── TabItem.tsx         # Education/work item row
├── SocialIcons.tsx     # GitHub / email / LinkedIn links
├── theme-provider.tsx  # next-themes wrapper
└── toggleButton.tsx    # Light/dark mode toggle button
data/
├── personalInfo.tsx    # Name, DOB (for dynamic age), role, location, description
├── education.tsx       # Education entries
├── projects.tsx        # Projects list and featuredProjects export
├── posts.tsx           # Posts data
└── poems.tsx           # Poems data
lib/
├── getAge.ts           # Calculates age from YYYY-MM-DD birthdate
└── utils.ts            # Class name helper (cn)
public/
├── resume.pdf          # Linked from the Resume button on the home page
└── *.png               # Project preview images and institution logo
```

## Customization

- **Profile & metadata:** Update `data/personalInfo.tsx` and the `metadata` object in `app/layout.tsx`.
- **Education / work:** Edit `data/education.tsx`. A commented-out `Work` tab is ready in `app/page.tsx`.
- **Projects:** Edit `data/projects.tsx` and choose which items appear on the home page via `featuredProjects`. Place preview images in `public/`.
- **Social links:** Update `iconLinks` in `components/SocialIcons.tsx`.
- **Resume:** Replace `public/resume.pdf`.
- **Extra routes:** Uncomment entries in `components/Navbar.tsx` (and the posts section in `app/page.tsx`) to expose `/posts`, `/poems`, or `/pics`. Note that `/pics` reads directly from `public/pics/`, so create that folder and add images before enabling it.

## Deployment

Deploy on [Vercel](https://vercel.com/) or any host that supports Next.js:

```bash
bun run build
bun start
```
