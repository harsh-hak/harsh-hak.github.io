import React from 'react';
import { resumeData } from '../data';
import Terminal from './Terminal';
import FadeInSection from './FadeInSection';
import { renderFormattedText } from '../utils/formatText.jsx';
import deakinLogo from '../assets/deakin-logo.png';
import bcaLabsLogo from '../assets/bca-labs-logo.png';
import dpaLogo from '../assets/dpa-logo.svg';

const logoMap = {
    'Deakin University, GIFT City Campus': { src: deakinLogo, alt: 'Deakin University logo' },
    'Decimal Point Analytics Pvt. Ltd.': { src: dpaLogo, alt: 'Decimal Point Analytics logo' },
    'BCA Labs': { src: bcaLabsLogo, alt: 'BCA Labs logo' },
};

const Experience = () => {
    return (
        <section id="experience" className="container experience-container">
            <FadeInSection>
                <h2 className="section-title">
                    EXPERIENCE
                </h2>

                <div style={{ position: 'relative' }}>
                    {/* Vertical Connector Line */}
                    <div className="timeline-connector" />

                    {resumeData.experience.map((exp, idx) => (
                        <div key={idx} className="timeline-item">
                            {/* Dot */}
                            <div className="timeline-dot" />

                            <div className="interactive-card">
                                <Terminal title={`${exp.company}`}>
                                    <div className="experience-header">
                                        <div>
                                            <h3 className="experience-role">{exp.role}</h3>
                                            <span className="experience-duration">{exp.duration}</span>
                                        </div>
                                        {logoMap[exp.company] && (
                                            <img
                                                src={logoMap[exp.company].src}
                                                alt={logoMap[exp.company].alt}
                                                className="experience-logo"
                                            />
                                        )}
                                    </div>
                                    <p className="experience-location">{exp.location}</p>
                                    {exp.mentor && (
                                        <p style={{ margin: '0 0 0.75rem 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                                            <span style={{ color: 'var(--primary)' }}>// Mentor: </span>
                                            {exp.mentorLink ? (
                                                <a
                                                    href={exp.mentorLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    style={{ color: 'var(--accent)', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                                                >
                                                    {exp.mentor}
                                                </a>
                                            ) : (
                                                exp.mentor
                                            )}
                                        </p>
                                    )}
                                    <ul className="experience-list">
                                        {exp.description.map((desc, i) => (
                                            <li key={i} className="experience-list-item">{renderFormattedText(desc)}</li>
                                        ))}
                                    </ul>
                                </Terminal>
                            </div>
                        </div>
                    ))}
                </div>
            </FadeInSection>
        </section>
    );
};

export default Experience;
