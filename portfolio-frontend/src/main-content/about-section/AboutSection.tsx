import { formatDate } from '../../helpers/formatDates';
import { profile, journey, type JourneyStep } from '../../data/content';
import './AboutSection.css'

const stepDates = (step: JourneyStep) =>
    step.start_date ? `${formatDate(step.start_date)} – ${formatDate(step.end_date)}` : 'Next'

const AboutSection = () => {
    const facts: [string, string][] = [
        ['Location', profile.address],
        ['Origin', profile.nationality],
        ['University', profile.university],
        ['Program', profile.program],
        ['Year', profile.year],
        ['Focus', profile.focus],
        ['Languages', profile.languages.join(', ')],
    ]

    return (
        <section className="section" id="about">
            <div className="sec-header reveal">
                <div className="sec-eyebrow">Who I Am</div>
                <h2 className="sec-title">About Me</h2>
            </div>
            <div className="about-grid reveal">
                <div>
                    <div className="about-bio">
                        {profile.about_me.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                    <div style={{ marginTop: '48px' }}>
                        <div className="sec-eyebrow" style={{ marginBottom: '20px' }}>My Journey</div>
                        <div className="timeline">

                            {journey.map((step) => (
                                <div
                                    key={step.title}
                                    className={`tl-item${step.start_date && !step.end_date ? ' active' : ''}${!step.start_date ? ' next' : ''}`}
                                >
                                    <div className="tl-year">{stepDates(step)}</div>
                                    <div className="tl-role">{step.title}</div>
                                    <div className="tl-org">{step.institution}</div>
                                    <div className="tl-desc">{step.description}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
                <div>
                    <div className="about-sidebar-card reveal">
                        <div className="sec-eyebrow" style={{ marginBottom: '8px' }}>At a Glance</div>
                        {facts.filter(([, value]) => value).map(([label, value]) => (
                            <div className="info-row" key={label}>
                                <span className="info-label">{label}</span>
                                <span className="info-val">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;