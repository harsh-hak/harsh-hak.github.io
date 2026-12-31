import React from 'react';
import { resumeData } from '../data';
import Terminal from './Terminal';
import FadeInSection from './FadeInSection';
import { renderFormattedText } from '../utils/formatText.jsx';
import deakinLogo from '../assets/deakin-logo.png';
import jimsLogo from '../assets/jims_log.png';

const logoMap = {
    'Deakin University': { src: deakinLogo, alt: 'Deakin University logo' },
    'JIMS Engineering Management Technical Campus': { src: jimsLogo, alt: 'JIMS Greater Noida logo' },
};

const Education = () => {
    return (
        <section id="education" className="container experience-container">
            <FadeInSection>
                <h2 className="section-title">
                    EDUCATION
                </h2>

                <div style={{ position: 'relative' }}>
                    <div className="timeline-connector" />

                    {resumeData.education.map((edu, idx) => (
                        <div key={idx} className="timeline-item">
                            <div className="timeline-dot" />

                            <div className="interactive-card">
                                <Terminal title={edu.institution === 'Deakin University' ? (
                                    <a
                                        href="https://experts.deakin.edu.au/74506-harsh-kanojia"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}
                                    >
                                        {edu.institution}
                                    </a>
                                ) : edu.institution}>
                                    <div className="experience-header">
                                        <div>
                                            <h3 className="experience-role">{edu.degree}</h3>
                                            <span className="experience-duration">{edu.duration}</span>
                                        </div>
                                        {logoMap[edu.institution] && (
                                            <img
                                                src={logoMap[edu.institution].src}
                                                alt={logoMap[edu.institution].alt}
                                                className="experience-logo"
                                            />
                                        )}
                                    </div>
                                    <p className="experience-location">{edu.location}</p>
                                    <ul className="experience-list">
                                        {(edu.points || []).map((point, i) => (
                                            <li key={i} className="experience-list-item">{renderFormattedText(point)}</li>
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

export default Education;
