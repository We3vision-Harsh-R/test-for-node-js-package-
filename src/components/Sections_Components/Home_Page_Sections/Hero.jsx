import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';
import we3visionLogo from '../../../assets/images/Asset 26.png';
import AuroraHero from './AuroraHero';

const Hero = () => {
    const heroLogoRef = useRef(null);
    const [showAurora, setShowAurora] = useState(typeof window !== 'undefined' ? window.innerWidth <= 768 : false);

    useEffect(() => {
        const handleResize = () => {
            setShowAurora(window.innerWidth <= 768);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const hero = document.querySelector('.hero-dark');
        if (!hero || !heroLogoRef.current) return;

        const handleMouseMove = (e) => {
            if (!heroLogoRef.current) return;
            const rect = heroLogoRef.current.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = e.clientY - rect.top;
            heroLogoRef.current.style.setProperty('--mouse-x', `${x}%`);
            heroLogoRef.current.style.setProperty('--mouse-y', `${y}px`);
        };

        hero.addEventListener('mousemove', handleMouseMove);
        return () => hero.removeEventListener('mousemove', handleMouseMove);
    }, []);

    const handleNavClick = (e, targetId) => {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    };

    return (
        <>
            <header className="hero-dark">
                <div className="hero-grid-dark">

                    {/* Left Content */}
                    <div className="hero-content-dark">
                        <div className="hero-badge-dark" ref={heroLogoRef}>
                            <img src={we3visionLogo} alt="We3Vision" />
                        </div>
                        <h1 className="hero-title-dark">
                            Manage Projects & Tasks with AI Precision
                        </h1>
                        <p className="hero-description-dark">
                            The all-in-one centralized dashboard with role-based access control and an intelligent AI chat engine for instant project clarity.
                        </p>
                        <div className="hero-actions-dark">
                            <a href="#join-waitlist" className="btn-hero-primary">
                                Join the Waitlist
                            </a>
                            <a href="#features" className="btn-hero-secondary" onClick={(e) => handleNavClick(e, '#features')}>
                                Explore Features
                            </a>
                        </div>
                    </div>

                    {/* Right Mockup */}

                    <div className="hero-visual  hero-visual-dark">
                        <div className="mockup-container-dark float-anim">
                            <div className="mockup-inner    ">
                                <div className="app-mockup-responsive">

                                    <div className="mockup-header-dots">
                                        <div className="m-dot red"></div>
                                        <div className="m-dot yellow"></div>
                                        <div className="m-dot green"></div>
                                    </div>
                                    <div className="mockup-main-area">
                                        <div className="mockup-left-nav"></div>
                                        <div className="mockup-content">
                                            <div className="mockup-search">
                                                <div className='mockup-cards'>
                                                    <div className="m-card pink-border-1"></div>
                                                    <div className="m-card pink-border-2"></div>
                                                </div>
                                            </div>
                                            <div className="mockup-bottom-chart"></div>
                                        </div>
                                        <div className="mockup-right-col">
                                            <div className="m-line-sm"></div>
                                            <div className="m-line-md"></div>
                                            <div className="m-line-sm"></div>
                                            <div className="m-line-md last"></div>
                                        </div>
                                    </div>

                                </div>


                            </div>
                        </div>
                    </div>

                </div>
            </header>


            {/* Aurora Background */}
            {showAurora && (
                <div className="aurora-bg-wrapper">
                    <AuroraHero

                        speed={0.6}
                        scale={1.5}
                        brightness={1}
                        color1="#f7f7f7"
                        color2="#e100ff"
                        noiseFrequency={2.5}
                        noiseAmplitude={1}
                        bandHeight={0.5}
                        bandSpread={1}
                        octaveDecay={0.1}
                        layerOffset={0}
                        colorSpeed={1}
                        enableMouseInteraction
                        mouseInfluence={0.25}
                    />
                </div>
            )}

        </>
    );
};

export default Hero;