import React, { useState, useEffect, useRef } from 'react';
import './MajorFeatures.css'; 
import { Shield, MessageSquare, Lock, BarChart2, Zap, Users } from 'lucide-react';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';

const majorFeaturesData = [
    {
        id: 0,
        iconComp: MessageSquare,
        title: 'AI-Powered Chat',
        description: 'Our intelligent engine understands your project context, offering instant solutions and smart recommendations.'
    },
    {
        id: 1,
        iconComp: Lock,
        title: 'Secure Multi-Tenancy',
        description: 'Advanced security architecture ensuring complete data isolation and top-tier protection for all users.'
    },
    {
        id: 2,
        iconComp: BarChart2,
        title: 'SaaS Plan Management',
        description: 'Integrated plan management for organizations to scale resources as they grow and expand.'
    },
    {
        id: 3,
        iconComp: Zap,
        title: 'Scrum Automation',
        description: 'Automated task distribution that removes manual overhead and speeds up delivery cycles.'
    },
    {
        id: 4,
        iconComp: Shield,
        title: 'RBAC Control',
        description: 'Granular permission control ensures different roles have appropriate authority and access.'
    },
    {
        id: 5,
        iconComp: Users,
        title: 'Co-Workspace',
        description: 'An intelligent workspace enabling multi-user collaboration with AI-powered guidance and insights.'
    }
];

const MajorFeatures = () => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isHovered, setIsHovered] = useState(false);
    const timeoutRef = useRef(null);
    const startTimeRef = useRef(Date.now());
    const remainingTimeRef = useRef(5000);

    const goToIndex = (index) => {
        setActiveIndex(index);
        remainingTimeRef.current = 5000;
    };

    useEffect(() => {
        if (!isHovered) {
            startTimeRef.current = Date.now();
            timeoutRef.current = setTimeout(() => {
                setActiveIndex((current) => (current + 1) % majorFeaturesData.length);
                remainingTimeRef.current = 5000;
            }, remainingTimeRef.current);
        } else {
            const elapsed = Date.now() - startTimeRef.current;
            remainingTimeRef.current = Math.max(0, remainingTimeRef.current - elapsed);
            clearTimeout(timeoutRef.current);
        }
        return () => clearTimeout(timeoutRef.current);
    }, [isHovered, activeIndex]);

    const activeFeature = majorFeaturesData[activeIndex];
    const ActiveIcon = activeFeature.iconComp;

    return (
        <section className="major-features-section" id="features">
            <div className="mf-header">
                <h4 className="mf-subtitle" id='hero-second-trigged'>MAJOR FEATURES</h4>
                <div className="mf-title-wrapper">
                    <CentralizedSection heading="EVERYTHING" subText="you need to succeed" />
                </div>
            </div>

            <div 
                className={`mf-slider-container ${isHovered ? 'paused' : ''}`}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                {/* Main Active Card */}
                <div className="mf-main-card">
                    <div className="mf-main-fade-wrapper" key={activeIndex}>
                        <div className="mf-main-icon-wrapper">
                            <ActiveIcon size={46} color="#fff" strokeWidth={1.5} />
                        </div>
                        <div className="mf-main-card-content">
                            <h3 className="mf-main-card-title">{activeFeature.title}</h3>
                            <p className="mf-main-card-desc">{activeFeature.description}</p>
                        </div>
                    </div>
                </div>

                {/* Thumbnail Cards Row */}
                <div className="mf-thumbnails-row">
                    {majorFeaturesData.map((feature, index) => {
                        const IconComp = feature.iconComp;
                        const isActive = index === activeIndex;
                        return (
                            <div 
                                key={feature.id} 
                                className={`mf-thumb-card ${isActive ? 'active' : ''}`}
                                onClick={() => goToIndex(index)}
                            >
                                <div className="mf-thumb-icon-wrapper">
                                    <IconComp size={28} color="#fff" strokeWidth={2.5} />
                                </div>
                                <span className={`mf-thumb-title ${isActive ? 'active' : ''}`}>
                                    {feature.title}
                                </span>
                            </div>
                        );
                    })}
                </div>

                {/* Progress Indicators */}
                <div className="mf-progress-indicators">
                    {majorFeaturesData.map((feature, index) => (
                        <div 
                            key={feature.id} 
                            className={`mf-progress-dot ${index === activeIndex ? 'active' : ''}`}
                            onClick={() => goToIndex(index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MajorFeatures;
