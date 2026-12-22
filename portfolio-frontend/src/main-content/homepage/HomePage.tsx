import './HomePage.css'
import { site, featuredProject } from '../../data/site'
import DevHint from '../../components/DevHint'
import { ArrowRight, ArrowUpRight, Award, Cap, Download } from '../../components/Icons'

const HomePage = () => {
    const hasGpa = site.gpa !== ''
    const hasDeansList = site.deansList.length > 0

    return (
        <section className="section hero" id="home">
            <div className="hero-grid">
                <div className="hero-copy">
                    <div className="hero-eyebrow">
                        Computer Science · AI &amp; Machine Learning
                    </div>
                    <h1 className="hero-title">
                        {site.name.split(' ').slice(0, -1).join(' ')}{' '}
                        <span className="hero-title-last">{site.name.split(' ').slice(-1)}</span>
                    </h1>
                    <p className="hero-role">{site.role}</p>
                    <p className="hero-sub">
                        CS student at Ashesi University with a focus on AI and machine learning, building tools
                        that serve African communities, from farmers in Rwanda to students across the continent.
                    </p>

                    <div className="hero-ctas">
                        <a href="#projects" className="btn btn-primary">
                            See my work <ArrowRight size={15} />
                        </a>
                        {site.resumeUrl ? (
                            <a href={site.resumeUrl} className="btn btn-accent" target="_blank" rel="noreferrer">
                                <Download size={15} /> Résumé
                            </a>
                        ) : (
                            <DevHint>add resumeUrl in src/data/site.ts</DevHint>
                        )}
                        <a href="#contact" className="btn btn-ghost">Get in touch</a>
                    </div>
                </div>

                <div className="hero-portrait reveal">
                    <img src="/profile.webp" alt={`Portrait of ${site.name}`} width={600} height={800} />
                    <div className="portrait-tag">
                        <span>Ashesi University</span>
                        <span>Rwanda 🇷🇼</span>
                    </div>
                </div>
            </div>

            <div className="highlights reveal">
                {hasGpa ? (
                    <div className="highlight highlight-gold">
                        <div className="highlight-label"><Cap size={14} /> Cumulative GPA</div>
                        <div className="highlight-value">
                            {site.gpa}<span className="highlight-scale">/ {site.gpaScale}</span>
                        </div>
                    </div>
                ) : (
                    <DevHint>add gpa in src/data/site.ts</DevHint>
                )}

                {hasDeansList ? (
                    <div className="highlight highlight-gold">
                        <div className="highlight-label"><Award size={14} /> Dean's List</div>
                        <div className="highlight-value highlight-value-sm">
                            {site.deansList.length > 1 ? `${site.deansList.length}× honoree` : 'Honoree, Ashesi University'}
                        </div>
                        <div className="highlight-note">{site.deansList.join(' · ')}</div>
                    </div>
                ) : (
                    <DevHint>add deansList in src/data/site.ts</DevHint>
                )}

                <div className="highlight">
                    <div className="highlight-label">Scholarship</div>
                    <div className="highlight-value highlight-value-sm">Mastercard Foundation Scholar</div>
                    <div className="highlight-note">Ashesi University · BSc Computer Science</div>
                </div>

                <a className="highlight highlight-link" href={featuredProject.liveUrl} target="_blank" rel="noreferrer">
                    <div className="highlight-label">
                        <span className="pulse-dot" aria-hidden="true"></span> Live now
                    </div>
                    <div className="highlight-value highlight-value-sm">
                        {featuredProject.name} <ArrowUpRight size={16} />
                    </div>
                    <div className="highlight-note">{featuredProject.tagline}</div>
                </a>
            </div>
        </section>
    )
}

export default HomePage
