import { useEffect, useState } from 'react';
import './ProjectsSection.css'
import ProjectsService from '../../services/ProjectsService';
import { featuredProject } from '../../data/site';
import { ArrowUpRight, GitHub } from '../../components/Icons';

type Project = {
    id: number,
    uuid: string,
    category: string,
    name: string,
    languages: string[],
    description: string,
    github_url: string,
    live_url: string
}

const FeaturedProject = () => {
    const p = featuredProject
    return (
        <article className="featured reveal">
            <a className="featured-shot" href={p.liveUrl} target="_blank" rel="noreferrer" aria-label={`Open ${p.name}`}>
                <div className="browser-bar" aria-hidden="true">
                    <span></span><span></span><span></span>
                    <div className="browser-url">{p.liveUrl?.replace('https://', '')}</div>
                </div>
                <img src={p.image} alt={`${p.name} match page`} width={1280} height={1180} loading="lazy" />
            </a>
            <div className="featured-body">
                <div className="featured-kicker">
                    <span className="pulse-dot" aria-hidden="true"></span> Featured · Live
                </div>
                <h3 className="featured-title">{p.name}</h3>
                <p className="featured-tagline">{p.tagline}</p>
                <p className="featured-desc">{p.description}</p>
                <ul className="featured-points">
                    {p.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
                <div className="project-tags">
                    {p.stack.map((s) => <span className="project-tag" key={s}>{s}</span>)}
                </div>
                <div className="featured-actions">
                    {p.liveUrl && (
                        <a className="btn btn-accent" href={p.liveUrl} target="_blank" rel="noreferrer">
                            Visit live site <ArrowUpRight size={15} />
                        </a>
                    )}
                    {p.codeUrl && (
                        <a className="btn btn-ghost" href={p.codeUrl} target="_blank" rel="noreferrer">
                            <GitHub size={15} /> Source
                        </a>
                    )}
                </div>
            </div>
        </article>
    )
}

const ProjectsSection = () => {
    const [projects, setProjects] = useState<Project[]>([])

    useEffect(() => {
        ProjectsService.getProjects()
            .then((results) => setProjects(results.data))
            .catch(() => setProjects([]))
    }, [])

    // The featured project is shown above; don't repeat it if it's also in the database.
    const others = projects.filter((p) => p.name.toLowerCase() !== featuredProject.name.toLowerCase())

    return (
        <section className="section" id="projects">
            <div className="sec-header reveal">
                <div className="sec-eyebrow">What I've Built</div>
                <h2 className="sec-title">Projects</h2>
                <p className="sec-desc">From live sports platforms to data pipelines: work that solves real problems and
                    pushes my technical limits.</p>
            </div>

            <FeaturedProject />

            {others.length > 0 && (
                <div className="projects-grid">
                    {others.map((project) => (
                        <div className="project-card" key={project.uuid}>
                            <div className="project-img">
                                <svg className="project-img-pattern" viewBox="0 0 400 160" aria-hidden="true">
                                    <defs>
                                        <pattern id={`dots-${project.uuid}`} width="20" height="20" patternUnits="userSpaceOnUse">
                                            <circle cx="1" cy="1" r="1" fill="white" />
                                        </pattern>
                                    </defs>
                                    <rect width="400" height="160" fill={`url(#dots-${project.uuid})`} />
                                </svg>
                                <span className="project-img-label">{project.category.toUpperCase()}</span>
                            </div>
                            <div className="project-body">
                                <div className="project-tags">
                                    {project.languages.map((language) => (
                                        <span className="project-tag" key={language}>{language}</span>
                                    ))}
                                </div>
                                <div className="project-title">{project.name}</div>
                                <div className="project-desc">{project.description}</div>
                                <div className="project-links">
                                    {project.github_url && (
                                        <a href={project.github_url} className="project-link" target="_blank" rel="noreferrer">
                                            <GitHub size={13} /> GitHub
                                        </a>
                                    )}
                                    {project.live_url && (
                                        <a href={project.live_url} className="project-link" target="_blank" rel="noreferrer">
                                            <ArrowUpRight size={13} /> Live Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default ProjectsSection;
