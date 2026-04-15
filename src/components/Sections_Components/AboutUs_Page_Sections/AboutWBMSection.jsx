import React from 'react';
import './AboutWBMSection.css';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';

const AboutWBMSection = () => {
    return (
        <div className="aboutus-page">
            <CentralizedSection heading="ABOUT" subText="webugmate" />

            <div className='about-content-section'>
                <div className='para-1'>
                    <strong>Webugmate</strong> is an AI-powered internal resolution and knowledge platform developed by We3vision Private Limited. It enables secure, role-based access to organizational intelligence, streamlining technical queries, communication, and structured workflows. Designed for modern enterprises, Webugmate centralizes information, accelerates issue resolution, and enhances operational efficiency through controlled, scalable AI infrastructure.
                </div>

                <div className='para-2'>
                    <strong>We3vision Private Limited</strong> is a leading IT service company, founded in 2019 and based in India. We blend technology, designing, and strategy to deliver high performance solutions across Web Development, App Development, AR, VR, XR, CGI & 3D Animation, CRM, ERP, and Digital Branding.
                </div>
            </div>

           

        </div>
    );
};

export default AboutWBMSection;
