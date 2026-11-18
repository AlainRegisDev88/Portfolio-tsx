import { formatDate } from '../../helpers/formatDates';
import { JourneyServices } from '../../services/JourneyServices';
import { ProfileServices } from '../../services/ProfileServices';
import './AboutSection.css'
import { useState, useEffect } from 'react';

const AboutSection = () => {

    type Profile = {
        id: string,
        about_me: string[],
        name: string,
        picture: string,
        address: string,
        nationality: string,
        university: string,
        program: string,
        year: string,
        focus: string,
        languages: string[]

    }

    type Journey = {
        uuid: string,
        start_date: string | null,
        end_date: string | null,
        title: string,
        institution: string,
        description: string
    }



    const [profile, setProfile] = useState<Profile[]>([]);
    const [journey, setJourney] = useState<Journey[]>([]);


    useEffect(() => {
        const getProjects = async () => {
            try {
                const result = await ProfileServices.getProfile()
                console.log(result.data)
                setProfile(result.data)
            } catch (error) {
                console.log(error)
            }


        }

        const getJourney = async () => {
            try {

                const response = await JourneyServices.getJourney();
                setJourney(response.data);

            } catch (error) {
                console.error("Issue with loading data", error);
                alert("We are having trouble loading this page! Please Refresh");
                // Here you can use state error and display it in case its needed
            }
        }

        getJourney();
        getProjects();
    }, [])


    return (
        <section className="section" id="about">
            <div className="sec-header reveal">
                <div className="sec-eyebrow">Who I Am</div>
                <h2 className="sec-title">About Me</h2>
            </div>
            <div className="about-grid reveal">
                <div>
                    <div className="about-bio">
                        {profile[0]?.about_me.map((about_me_unit) => { return (<p>{about_me_unit}</p>) })}
                    </div>
                    <div style={{ marginTop: '48px' }}>
                        <div className="sec-eyebrow" style={{ marginBottom: '20px' }}>My Journey</div>
                        <div className="timeline">

                            {journey.map((step) => {
                                return (
                                    <div id={step.uuid} className="tl-item">
                                        <div className="tl-year">{formatDate(step.start_date)} – {formatDate(step.end_date)}</div>
                                        <div className="tl-role">{step.title}</div>
                                        <div className="tl-org">{step.institution}</div>
                                        <div className="tl-desc">{step.description}</div>
                                    </div>
                                )
                            })}

                            /* {<p>
                                /* <div className="tl-item">
                                    <div className="tl-year">2021 – 2024</div>
                                    <div className="tl-role">High School</div>
                                    <div className="tl-org">College Saint Andre, Rwanda</div>
                                    <div className="tl-desc">Completed secondary education and began exploring programming and technology
                                        independently.</div>
                                </div>
                                <div className="tl-item">
                                    <div className="tl-year">March, 2026</div>
                                    <div className="tl-role">Aspire Leaders Program</div>
                                    <div className="tl-org">Cohort 1, 2026</div>
                                    <div className="tl-desc">Developed leadership frameworks and community impact skills alongside exceptional
                                        peers from across Africa.</div>
                                </div>
                                <div className="tl-item">
                                    <div className="tl-year">May, 2026 - June, 2026</div>
                                    <div className="tl-role">Future Interns</div>
                                    <div className="tl-org">Internship: Data Science & Analytics</div>
                                    <div className="tl-desc">Successfully completed a  1-month internship program in Data Science & Analytics at Future Interns from May-2026 to June-2026.</div>
                                </div>
                                <div className="tl-item">
                                    <div className="tl-year">June, 2026 - August, 2026</div>
                                    <div className="tl-role">Codetopia Community</div>
                                    <div className="tl-org">Internship: Projects and Open-source</div>
                                    <div className="tl-desc">Completed a 2-month internship at Codetopia community. I mastered source control (Git, GitHub) which suits me well for collaboration.</div>
                                </div>
                                <div className="tl-item active">
                                    <div className="tl-year">2025 – Present</div>
                                    <div className="tl-role">BSc. Computer Science</div>
                                    <div className="tl-org">Ashesi University · MasterCard Foundation Scholar</div>
                                    <div className="tl-desc">Building foundations in CS while working on real-world projects in data science,
                                        web development, and AI research.</div>
                                </div>
                                <div className="tl-item">
                                    <div className="tl-year">Future</div>
                                    <div className="tl-role">AI/ML Engineer</div>
                                    <div className="tl-org">Focused on African challenges</div>
                                    <div className="tl-desc">Building crop disease detection, weather prediction, and community intelligence
                                        systems for farmers in my home region.</div>
                                </div> */
                            </p>} */
                            
                        </div>
                    </div>
                </div>
                <div>
                    <div className="about-sidebar-card reveal">
                        <div className="profile-placeholder "><img src={profile[0]?.picture} alt="Profile Photo" className='w-100 h-100 object-fit-cover br-100' /></div>
                        <div className="info-row"><span className="info-label">Location</span><span className="info-val">{profile[0]?.address}</span>
                        </div>
                        <div className="info-row"><span className="info-label">Origin</span><span className="info-val">{profile[0]?.nationality}</span></div>
                        <div className="info-row"><span className="info-label">University</span><span className="info-val">{profile[0]?.university}</span></div>
                        <div className="info-row"><span className="info-label">Program</span><span className="info-val">{profile[0]?.program}</span></div>
                        <div className="info-row"><span className="info-label">Year</span><span className="info-val">{profile[0]?.year}</span></div>
                        <div className="info-row"><span className="info-label">Focus</span><span className="info-val">{profile[0]?.focus}</span></div>
                        <div className="info-row"><span className="info-label">Languages</span><span className="info-val">{profile[0]?.languages?.map((lang) => lang).join(", ")}</span></div>
                    </div>
                    <div
                        style={{ marginTop: '24px', background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '28px' }}
                        className="reveal">
                        <div className="sec-eyebrow" style={{ marginBottom: '16px' }}>Personality</div>
                        <div id="personality-bars"></div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default AboutSection;