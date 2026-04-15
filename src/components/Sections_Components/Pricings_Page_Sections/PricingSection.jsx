import React from 'react';
import '../Pricings_Page_Sections/PricingSection.css';
import PricingCardsSection from './PricingCardsSection';
import PlatformCards from '../Features_Page_Sections/PlatformCards';
import Newsletter from '../../Common_Components/Newsletter';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';
import SavalPricingPage from './SavalPricingPage';
import './SavalPricingPage.css';

const PricingSection = () => {

    return (
        <div className="pricing-page">

            {/* pricing cards section */}
            <PricingCardsSection />

            {/* platform features section */}
            <CentralizedSection heading="PLATFORM" subText="features " />
            <PlatformCards />

            {/* pricing page saval section */}
            <SavalPricingPage />

            {/* newsletter section */}
            <Newsletter />

        </div>
    );
};

export default PricingSection;
