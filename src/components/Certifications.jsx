import React from 'react';
import { resumeData } from '../data';
import Terminal from './Terminal';
import FadeInSection from './FadeInSection';
import securityPlusBadge from '../assets/security-plus-badge.png';
import oracleBadge from '../assets/oracle-ai-badge.png';
import awsBadge from '../assets/aws-solutions-architect-associate-badge.png';
import cpentBadge from '../assets/cpent-badge.png';

const badgeMap = {
    'EC-Council': cpentBadge,
    'CompTIA': securityPlusBadge,
    'Oracle': oracleBadge,
    'Amazon Web Services (AWS)': awsBadge,
};

const Certifications = () => {
    return (
        <section id="certifications" className="container certifications-container">
            <FadeInSection>
                <h2 className="section-title">
                    CERTIFICATIONS
                </h2>

                <div style={{ position: 'relative' }}>
                    <div className="timeline-connector" />

                    {resumeData.certifications.map((cert, idx) => (
                        <div key={idx} className="timeline-item">
                            <div className="timeline-dot" />

                            <div className="interactive-card">
                                <Terminal title="">
                                    <div className="experience-header">
                                        <div>
                                            <h3 className="experience-role">{cert.title}</h3>
                                            <span className="experience-duration">{cert.date}</span>
                                        </div>
                                        {badgeMap[cert.issuer] && (
                                            <img
                                                src={badgeMap[cert.issuer]}
                                                alt={`${cert.issuer} Badge`}
                                                className="cert-logo"
                                            />
                                        )}
                                    </div>
                                    {cert.score && (
                                        <div className="cert-meta">
                                            <div><span>&gt;</span> SCORE: {cert.score}</div>
                                        </div>
                                    )}
                                </Terminal>
                            </div>
                        </div>
                    ))}
                </div>
            </FadeInSection>
        </section>
    );
};

export default Certifications;
