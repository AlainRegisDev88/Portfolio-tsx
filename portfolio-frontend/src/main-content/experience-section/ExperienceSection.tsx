import './ExperienceSection.css'
import { experience as experiences } from '../../data/content';
import { formatDate } from '../../helpers/formatDates';

const ExperienceSection = () => {
    return (
        <section className="section" id="experience">
            <div className="sec-header reveal">
                <div className="sec-eyebrow">Where I've Contributed</div>
                <h2 className="sec-title">Experience</h2>
            </div>
            <div className="exp-grid reveal">

                {experiences.map((experience) => {
                    return (
                        <div className="exp-card" key={`${experience.name}-${experience.organisation}`}>
                            <div className="exp-type">{experience.category}</div>
                            <div className="exp-title">{experience.name}</div>
                            <div className="exp-org">{experience.organisation}</div>
                            <div className="exp-desc">{experience.description}</div>
                            <div className="exp-period">{experience.start_date ? `${formatDate(experience.start_date)} – ${formatDate(experience.end_date)}` : 'Present'}</div>
                        </div>
                    )
                })}
            </div>
        </section>
    );
}

export default ExperienceSection;