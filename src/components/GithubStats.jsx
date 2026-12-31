import React, { useEffect, useRef, useState } from 'react';
import { resumeData } from '../data';

const GithubStats = () => {
    const [ghState, setGhState] = useState({ loading: true, error: false });
    const thmBadgeRef = useRef(null);

    useEffect(() => {
        const container = thmBadgeRef.current;
        if (!container) return;
        // The TryHackMe badge script (in index.html) document.writes an embed
        // iframe at the end of <body>; move it into the badge section.
        const iframe = document.querySelector('iframe[src="https://tryhackme.com/badge/t/bd7eefebfc4f5cf50dd8e33f36a5bcd1366f7570b8394a9caf3eb2895e454c407a87bd5408c336e340b59b1911a4c0ed/embed"]');
        if (iframe && iframe.parentElement !== container) {
            container.appendChild(iframe);
        }
    }, []);

    return (
        <section id="github-stats" className="container gh-stats-container">
            <h2 className="section-title" style={{ marginBottom: '3rem' }}>
                GITHUB_COMMITS
            </h2>

            {/* GitHub Graph */}
            <div className="gh-chart-container" style={{ position: 'relative', minHeight: '120px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                {ghState.loading && !ghState.error && (
                    <div className="terminal-placeholder" style={{ fontFamily: 'var(--font-mono)', color: 'var(--secondary)', fontSize: '0.9rem', textAlign: 'center', padding: '20px', border: '1px dashed var(--secondary)' }}>
                        [~] FETCHING CONTRIBUTIONS FROM API.GITHUB.COM...
                    </div>
                )}
                {ghState.error && (
                    <div className="terminal-error" style={{ fontFamily: 'var(--font-mono)', color: '#6b7280', fontSize: '0.9rem', textAlign: 'center', padding: '20px', border: '1px dashed #d1d5db', borderRadius: '8px' }}>
                        [!] OFFLINE: FAILED TO RETRIEVE GITHUB TELEMETRY
                    </div>
                )}
                <img
                    src={`https://ghchart.rshah.org/2563eb/${resumeData.contact.github}`}
                    alt="Github Contributions"
                    className="gh-chart-img"
                    style={{ display: ghState.loading || ghState.error ? 'none' : 'block' }}
                    onLoad={() => setGhState({ loading: false, error: false })}
                    onError={() => setGhState({ loading: false, error: true })}
                />
                {!ghState.loading && !ghState.error && (
                    <div className="gh-chart-caption">
                        Data from GitHub
                    </div>
                )}
            </div>

            {/* TryHackMe Badge */}
            <h3 className="gh-label thm">TRYHACKME_RANK</h3>
            <div className="thm-badge-container" style={{ position: 'relative', minHeight: '80px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div ref={thmBadgeRef} className="thm-badge-embed" />
            </div>
        </section>
    );
};

export default GithubStats;
