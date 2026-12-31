import React from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { resumeData } from '../data';
const profileImg = '/profile.jpg';
import deakinLogo from '../assets/deakin-logo.png';
import cpentBadge from '../assets/cpent-badge.png';
import securityPlusBadge from '../assets/security-plus-badge.png';
import awsBadge from '../assets/aws-solutions-architect-associate-badge.png';
import oracleBadge from '../assets/oracle-ai-badge.png';

const EmailIcon = () => (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <defs>
            <linearGradient id="mail-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#6ec1ff" />
                <stop offset="1" stopColor="#1e8cff" />
            </linearGradient>
        </defs>
        <rect x="2" y="5" width="20" height="14" rx="2" fill="url(#mail-grad)" />
        <path d="M3 7.5 12 13l9-5.5" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
);

const SubstackIcon = () => (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
        <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" fill="#d6771a" />
    </svg>
);

const Hero = () => {
    const interests = [
        'AI Security, LLM Safety, Security Evaluation & Agentic Systems',
        'Penetration Testing, Red Teaming & Offensive Security (incl. CTF)',
        'Security Automation & Threat Detection'
    ];

    const certifications = [
        { src: cpentBadge, alt: 'EC-Council C|PENT badge', title: 'Certified Penetration Testing Professional (C|PENT) v200', caption: 'EC-Council C|PENT' },
        { src: securityPlusBadge, alt: 'CompTIA Security+ badge', title: 'CompTIA Security+ (SY0-701)', caption: 'CompTIA Security+' },
        { src: awsBadge, alt: 'AWS Certified Solutions Architect - Associate badge', title: 'AWS Certified Solutions Architect - Associate', caption: 'AWS Solutions Architect' },
        { src: oracleBadge, alt: 'Oracle Cloud Infrastructure AI Foundations Associate badge', title: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate', caption: 'Oracle AI Foundations' },
    ];

    const affiliations = [
        { src: deakinLogo, alt: 'Deakin University logo', title: 'Deakin University', href: 'https://experts.deakin.edu.au/74506-harsh-kanojia' },
    ];

    const profileLinks = [
        { label: 'Email', href: `mailto:${resumeData.contact.email}`, icon: <EmailIcon /> },
        { label: 'Resume', href: resumeData.contact.cv, external: true, icon: <span className="cv-icon-text">CV</span> },
        { label: 'LinkedIn', href: `https://linkedin.com/in/${resumeData.contact.linkedin}`, external: true, icon: <FaLinkedinIn size={20} color="#0a66c2" /> },
        { label: 'GitHub', href: `https://github.com/${resumeData.contact.github}`, external: true, icon: <FaGithub size={21} color="#1f6fbd" /> },
        { label: 'Substack', href: `https://${resumeData.contact.substack}.substack.com/`, external: true, icon: <SubstackIcon /> },
    ];

    return (
        <section id="about" className="intro-section">
            <header className="intro-header">
                <h1 className="intro-name">{resumeData.name}</h1>
            </header>

            <div className="about-grid">
                <div className="about-main">
                    <h2 className="section-title">About Me</h2>
                    <p className="about-lead">{resumeData.summary}</p>

                    <p className="about-note">
                        Currently pursuing a Master of Cyber Security at{' '}
                        <a className="inline-link" href="https://experts.deakin.edu.au/74506-harsh-kanojia" target="_blank" rel="noopener noreferrer">Deakin University</a> (WAM: 80%),
                        with a BCA in Cyber Security from JIMS Engineering Management Technical Campus (CGPA: 8.2).
                    </p>

                    <p className="about-note">
                        <strong>I am looking for Research / Applied Scientist internship positions for 2027 in AI Security &amp; LLM Safety, and research roles in AI security and offensive security.</strong>{' '}
                        Feel free to <a className="inline-link" href={`mailto:${resumeData.contact.email}`}>reach out</a> if you want to discuss security, AI, or building something useful.
                    </p>

                    <p className="about-note">
                        I also compete in CTFs with my team{' '}
                        <a className="inline-link" href="https://github.com/harsh-hak/ETC-Ethical-Coders" target="_blank" rel="noopener noreferrer">ETC (Ethical Coders)</a>.
                    </p>

                    <div className="about-cta-row">
                        <a className="text-button" href={resumeData.contact.cv} target="_blank" rel="noreferrer">Resume</a>
                        <a className="text-button" href={`https://topmate.io/${resumeData.contact.topmate}`} target="_blank" rel="noopener noreferrer">Book a 1:1 Call</a>
                        <a className="text-button" href="#projects">View Projects</a>
                    </div>
                </div>

                <aside className="about-side">
                    <div className="portrait-wrap">
                        <img
                            src={profileImg}
                            alt="Harsh Kanojia"
                            className="portrait-img"
                            width="320"
                            height="400"
                            loading="eager"
                            fetchPriority="high"
                        />
                    </div>

                    <div className="profile-icon-links" aria-label="Profile links">
                        {profileLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="profile-icon-link"
                                title={link.label}
                                aria-label={link.label}
                                {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>

                    <div className="side-box">
                        <h3 className="side-label">Areas of Interest</h3>
                        <p className="interest-text">{interests.join(' · ')}</p>
                    </div>

                    <div className="side-box">
                        <h3 className="side-label">Certifications</h3>
                        <div className="certification-logos">
                            {certifications.map((cert) => (
                                <a key={cert.title} href="#certifications" className="certification-logo-link" title={cert.title} aria-label={cert.title}>
                                    <img src={cert.src} alt={cert.alt} />
                                    <span className="cert-caption">{cert.caption}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="side-box">
                        <h3 className="side-label">Affiliations</h3>
                        <div className="affiliation-logos">
                            {affiliations.map((aff) => (
                                <a key={aff.title} href={aff.href} target="_blank" rel="noopener noreferrer" className="affiliation-logo-link" title={aff.title} aria-label={aff.title}>
                                    <img src={aff.src} alt={aff.alt} />
                                </a>
                            ))}
                        </div>
                    </div>
                </aside>
            </div>
        </section>
    );
};

export default Hero;
