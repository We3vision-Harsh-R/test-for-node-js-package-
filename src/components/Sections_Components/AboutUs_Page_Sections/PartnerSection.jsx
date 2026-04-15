import React from 'react';   
import './PartnerSection.css'; 
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';
import vinodSirImg from '../../../assets/images/VinodSir.png';
import harshSirImg from '../../../assets/images/HarshSir.png';
import parthSirImg from '../../../assets/images/ParthSir.png';

const PartnerSection = () => {
    return (
        <div>
           

            {/* partners section */}
            <CentralizedSection heading="PARTNER" subText="ecosystem of collaboration" />
            <div className='para-3'>
                Objectively whiteboard transparent models for prospective information. Authoritatively my coordinate.
            </div>

            <div className='partner-photos'>

                <div className='partner-card'>
                    <div className='partner-img-wrap'>
                        {/* import imgs */}
                        <img src={vinodSirImg} alt="Vinod Patel" />
                    </div>
                    <p className='partner-exp'><strong>Experience:</strong> 15 Years</p>
                </div>

                <div className='partner-card'>
                    <div className='partner-img-wrap'>
                        <img src={harshSirImg} alt="Harsh Ramoliya" />
                    </div>
                    <p className='partner-exp'><strong>Experience:</strong> 7 Years</p>
                </div>

                <div className='partner-card'>
                    <div className='partner-img-wrap'>
                        <img src={parthSirImg} alt="Parth Patel" />
                    </div>
                    <p className='partner-exp'><strong>Experience:</strong> 3 Years</p>
                </div>

            </div>

        </div>
    );
};

export default PartnerSection;
