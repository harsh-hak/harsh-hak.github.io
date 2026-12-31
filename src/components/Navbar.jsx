import React, { useState, useEffect } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const navItems = [
        { label: 'About', href: '#about' },
        { label: 'Experience', href: '#experience' },
        { label: 'Projects', href: '#projects' },
        { label: 'Publications', href: '#research' },
        { label: 'Blog', href: '#blog' },
        { label: 'Contact', href: '#contact' }
    ];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            const offset = 76;
            const bodyRect = document.body.getBoundingClientRect().top;
            const elementRect = element.getBoundingClientRect().top;
            const elementPosition = elementRect - bodyRect;
            const offsetPosition = elementPosition - offset;
            window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    return (
        <nav className="navbar" style={{
            boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.04)' : 'none'
        }}>
            <div className="container navbar-container">
                <a href="#about" className="nav-brand" onClick={(e) => handleNavClick(e, '#about')}>
                    Harsh Kanojia
                </a>

                <div
                    onClick={() => setIsOpen(!isOpen)}
                    className="mobile-toggle"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    role="button"
                    tabIndex="0"
                >
                    {isOpen ? '✕' : '≡'}
                </div>

                <div className={`nav-links ${isOpen ? 'open' : ''}`}>
                    {navItems.map(item => (
                        <a
                            key={item.label}
                            href={item.href}
                            className="nav-link"
                            onClick={(e) => handleNavClick(e, item.href)}
                        >
                            {item.label}
                        </a>
                    ))}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
