import React from 'react';
import './ValuesSection.css';
import Newsletter from '../../Common_Components/Newsletter';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';

const ValuesSection = () => {
    return (
        <div>

            {/* CORE VALUES SECTION*/}
            <div className='core-values-section'>

                {/* Background heading */}
                <div className='core-values-header'>
                    <CentralizedSection heading="VALUES" subText="what drives us" />
                </div>

                {/* 2x2 Cards Grid */}
                <div className='cv-cards-grid'>

                    <div className='cv-card'>
                        <div className='cv-card-icon'>
                            <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="12" y1="2" x2="12" y2="6" /><line x1="12" y1="18" x2="12" y2="22" />
                                <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" /><line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
                                <line x1="2" y1="12" x2="6" y2="12" /><line x1="18" y1="12" x2="22" y2="12" />
                                <line x1="4.93" y1="19.07" x2="7.76" y2="16.24" /><line x1="16.24" y1="7.76" x2="19.07" y2="4.93" />
                                <circle cx="12" cy="12" r="4" />
                            </svg>
                        </div>
                        <h4 className='cv-card-title'>Innovative Projects</h4>
                        <p className='cv-card-desc'>Work on cutting-edge technologies and projects that push the boundaries of what's possible in tech and marketing.</p>
                    </div>

                    <div className='cv-card'>
                        <div className='cv-card-icon'>
                            <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                                <line x1="9" y1="9" x2="9.01" y2="9" />
                                <line x1="15" y1="9" x2="15.01" y2="9" />
                            </svg>
                        </div>
                        <h4 className='cv-card-title'>Creative Freedom</h4>
                        <p className='cv-card-desc'>Power your ideas, be inventive, and bring your unique skills to the table without micromanagement.</p>
                    </div>

                    <div className='cv-card'>
                        <div className='cv-card-icon'>
                            <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                                <polyline points="17 6 23 6 23 12" />
                            </svg>
                        </div>
                        <h4 className='cv-card-title'>Growth Opportunities</h4>
                        <p className='cv-card-desc'>We encourage upskilling, provide mentorship, and create opportunities to grow with the company.</p>
                    </div>

                    <div className='cv-card'>
                        <div className='cv-card-icon'>
                            <svg width="35" height="35" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                        </div>
                        <h4 className='cv-card-title'>Friendly Work Culture</h4>
                        <p className='cv-card-desc'>Work flexibly, collaborate remotely, and enjoy a supportive work environment with passionate colleagues.</p>
                    </div>

                </div>
            </div>

            {/* ===== NEWSLETTER SECTION ===== */}
            <Newsletter />

        </div>
    );
};

export default ValuesSection;
