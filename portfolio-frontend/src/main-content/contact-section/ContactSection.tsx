import './ContactSection.css'
import { site } from '../../data/site'
import DevHint from '../../components/DevHint'
import { ArrowUpRight, Download, GitHub, LinkedIn, Mail } from '../../components/Icons'

const ContactSection = () => {
    const links = [
        site.email && { label: 'Email', value: site.email, href: `mailto:${site.email}`, icon: <Mail size={18} /> },
        site.linkedin && {
            label: 'LinkedIn',
            value: site.linkedin.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''),
            href: site.linkedin,
            icon: <LinkedIn size={18} />,
        },
        { label: 'GitHub', value: site.github.replace(/^https?:\/\//, ''), href: site.github, icon: <GitHub size={18} /> },
        site.resumeUrl && { label: 'Résumé', value: 'Download PDF', href: site.resumeUrl, icon: <Download size={18} /> },
    ].filter((l): l is { label: string, value: string, href: string, icon: React.JSX.Element } => Boolean(l))

    return (
        <section className="section" id="contact">
            <div className="contact-panel reveal">
                <div className="sec-eyebrow">Let's Talk</div>
                <h2 className="contact-title">Have a project, role or idea?<br /><span>I'd love to hear about it.</span></h2>
                <p className="sec-desc">
                    Internships, research, collaborations or just a good conversation about technology in Africa.
                </p>

                <div className="contact-links">
                    {links.map((link) => (
                        <a
                            key={link.label}
                            className="contact-link"
                            href={link.href}
                            target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                            rel="noreferrer"
                        >
                            <span className="contact-icon">{link.icon}</span>
                            <span className="contact-text">
                                <span className="contact-label">{link.label}</span>
                                <span className="contact-value">{link.value}</span>
                            </span>
                            <ArrowUpRight size={16} />
                        </a>
                    ))}
                    {!site.email && <DevHint>add email in src/data/site.ts</DevHint>}
                    {!site.linkedin && <DevHint>add linkedin in src/data/site.ts</DevHint>}
                    {!site.resumeUrl && <DevHint>add resumeUrl in src/data/site.ts</DevHint>}
                </div>
            </div>
        </section>
    )
}

export default ContactSection
