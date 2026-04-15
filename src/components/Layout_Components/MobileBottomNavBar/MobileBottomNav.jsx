import React, { useState, useEffect } from 'react';
import { Home, Tag } from 'lucide-react';
import './MobileBottomNav.css';

const MobileBottomNav = () => {
    const [activeHash, setActiveHash] = useState(window.location.hash || '#');
    const [isHidden, setIsHidden] = useState(false);

    useEffect(() => {
        const handleHashChange = () => setActiveHash(window.location.hash || '#');
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const isNearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100;
            setIsHidden(isNearBottom);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className={`mobile-bottom-nav ${isHidden ? 'hidden' : ''}`}>
            <div className="bottom-nav-container">
                {/* Main Nav Pill with Ring Wrapper */}
                <div className="nav-main-pill-wrapper">
                    <div className="nav-main-pill">
                        <a 
                            href="#" 
                            className={`nav-item ${activeHash === '#' || activeHash === '' ? 'active' : ''}`}
                        >
                            <Home size={22} className="nav-icon" />
                            <span className="nav-label">HOME</span>
                        </a>
                        <a 
                            href="#pricings" 
                            className={`nav-item ${activeHash === '#pricings' ? 'active' : ''}`}
                        >
                            <Tag size={22} className="nav-icon" />
                            <span className="nav-label">PRICING</span>
                        </a>
                    </div>
                </div>

                {/* CTA Pill */}
                <a href="#join-waitlist" className="nav-cta-pill">
                    Join Waitlist
                </a>
            </div>
        </div>
    );
};

export default MobileBottomNav;
