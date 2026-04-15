import React from 'react';
import './We3visionSection.css';
import we3visionLogo from '../../../assets/images/Asset 26.png';
import weBugmateLogo from '../../../assets/images/WeBugMate 1920 (2X).png';
import weJobsLogo from '../../../assets/images/Asset 51.png';
import india1Logo from '../../../assets/images/india-1.png';
import india2Logo from '../../../assets/images/india-2.png';

const We3visionSection = () => {
    return ( 
           <div>

            {/* WE3VISION Section */}
            <div className="we3vision-section">
                <div className="we3vision-header">
                    <img src={we3visionLogo} alt="We3Vision Logo" className="we3vision-full-logo" />
                </div>

                <div className="cards-container">
                    {/* Card 1 */}
                    <div className="we-card">
                        <div className="we-card-header">
                            <img src={weBugmateLogo} alt="WeBugMate" className="card-brand-img" />
                        </div>
                        <p className="we-card-desc">
                            Commercial rollout, enterprise adoption, global market expansion, and revenue growth.
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="we-card">
                        <div className="we-card-header">
                            <img src={weJobsLogo} alt="WeJOBS" className="card-brand-img" />
                        </div>
                        <p className="we-card-desc">
                            A Nationwide job platform connecting talent to real opportunities across multiple industries.
                        </p>
                    </div>

                   
                </div>

                 {/* Card 3 */}
                   <div className='last-card'>
                        <div className='lastCard-box'>
                            <p className='lastCard-text'>"In  
                                <span className='lastCard-Boldtext'> 2026</span>, we launch Two powerful SaaS Products 
                                <span className='lastCard-Boldtext'> WeBugMate</span> and 
                                <span className='lastCard-Boldtext'> WeJOBS</span> advancing productivity, connectivity, and digital growth."</p>
                        </div>
                   </div>

                   {/* gov-logo-section */}
                   <div className='gov-logo-section'> 
                        <div className='gov-logo-box'>
                            <h2 className='gov-title'>WE3VISION <span className='gov-heading'>PROVIDED SOLUTION</span> FOR</h2>
                            <div className='gov-logo-img'>
                                <img src={india1Logo} alt="National Rural Infrastructure Development Agency" className='Gov1' />
                                <img src={india2Logo} alt="Ministry of Coal" className='Gov2' />
                            </div>
                        </div>
                   </div>
            </div>
            
            </div>
         
    );
};

export default We3visionSection;