# Regis Alain Udahemuka · Portfolio

Personal portfolio: React 19, TypeScript and Vite, deployed as a static site on Vercel.

Live at https://regis-udahemuka.vercel.app

## Run locally

```bash
cd portfolio-frontend
npm install
npm run dev        # http://localhost:5173
```

## Edit content

Everything on the site comes from two files. Edit, commit and push; Vercel rebuilds automatically.

| File | What's in it |
| --- | --- |
| `portfolio-frontend/src/data/site.ts` | Name, GPA, Dean's List, résumé link, email, LinkedIn, GitHub, featured project |
| `portfolio-frontend/src/data/content.ts` | About text, journey, skills, projects, experience, education |

Books, certifications, achievements, hobbies and blog posts are in their section components under
`portfolio-frontend/src/main-content/`. Images go in `portfolio-frontend/public/`
(the résumé at `public/resume.pdf`).

## Deploy (Vercel)

To set it up again from scratch, import the repository at vercel.com and set **Root Directory** to `portfolio-frontend`;
Vercel detects Vite and needs no other settings. The repository is connected: pushes to `main` go live, other branches get preview URLs.

## History

The earlier version with a Django REST backend is kept on the `archive/django-version` branch.
