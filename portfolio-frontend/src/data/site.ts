// Personal details and highlights shown across the site.
// Edit this file to update them; nothing here comes from the API.
// An empty string or empty list hides that item on the live site
// (in `npm run dev` a dashed "add ..." hint shows where it would go).

export const site = {
    name: 'Regis Alain Udahemuka',
    shortName: 'Regis',
    role: 'Computer Science @ Ashesi University',

    // Academic highlights, shown in the hero and on the Ashesi education card.
    gpa: '3.82',
    gpaScale: '4.00',
    deansList: ['Fall 2025', 'Spring 2026'] as string[],   // one entry per semester on the transcript

    // Put your CV at public/resume.pdf and keep this as '/resume.pdf',
    // or paste a full link (Google Drive, etc.).
    resumeUrl: '/resume.pdf',

    email: 'ualainregis@gmail.com',
    linkedin: 'https://www.linkedin.com/in/regis-alain-udahemuka',
    github: 'https://github.com/AlainRegisDev88',
}

export type FeaturedProject = {
    name: string
    tagline: string
    description: string
    highlights: string[]
    stack: string[]
    image: string
    liveUrl?: string
    codeUrl?: string
}

export const featuredProject: FeaturedProject = {
    name: 'AshesiScore',
    tagline: 'Live scores for Ashesi University sports',
    description:
        'A full-stack platform for football, basketball and volleyball on campus: live match centres with a running clock, fixtures, standings, brackets and player stats for fans, plus a console where student reporters record goals, cards and substitutions as they happen.',
    highlights: [
        'Live match screens with a browser-side clock synced to the API',
        'Role-based staff tools: reporters, sport admins and a super admin with an audit log',
        'Django REST API on PostgreSQL with JWT auth, OpenAPI docs and a tested Postman suite',
    ],
    stack: ['React 19', 'TypeScript', 'TanStack Query', 'Django REST', 'PostgreSQL', 'JWT'],
    image: '/projects/ashesiscore.webp',
    liveUrl: 'https://ashesiscore.onrender.com',
    codeUrl: 'https://github.com/AlainRegisDev88/ashesi-score-backend',
}
