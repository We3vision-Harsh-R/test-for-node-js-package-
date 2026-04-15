import React from 'react';
import PlatformCards from "./PlatformCards.jsx";
import './FeaturesPage.css';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized.jsx';

const FeaturesPage = () => {
    return (
        <div className="features-page-wrapper">
           <CentralizedSection heading="PLATFORM" subText="features " />
            <div className="features-page-description">
                <p>Discover the powerful capabilities that make our platform the intelligent choice for modern teams</p>
            </div>
            <PlatformCards />
        </div>
    );
};

export default FeaturesPage;