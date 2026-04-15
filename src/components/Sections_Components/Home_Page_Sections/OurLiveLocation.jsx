import React from 'react';
import './OurLiveLocation.css'; 
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';

const locations = [
  {
    country: "India (HQ)",
    address: "1/936 A, Floor-00 Ishwar Sadan Bhim Kachchhi Mohallo, Surat, Gujarat, India, 395001",
    phone: "+91 7383216096",
    mapLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.8020894726824!2d72.7981106752992!3d21.20001958187438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04ffd8663481f%3A0xd765a9dd57400316!2sWe3vision%20Private%20Limited!5e0!3m2!1sen!2sin!4v1770788907299!5m2!1sen!2sin",
    icon: "https://flagcdn.com/in.svg"
  },
  {
    country: "Germany",
    address: "Zum Lahnberg 64, Marburg, 35037",
    phone: "+49 15215307502",
    mapLink: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2520.5179243231278!2d8.820291776477086!3d50.821569860573355!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bc88433249aef9%3A0x69e4fcb30bb5c25c!2sZum%20Lahnberg%2064%2C%2035043%20Marburg%2C%20Germany!5e0!3m2!1sen!2sin!4v1770788968263!5m2!1sen!2sin",
    icon: "https://flagcdn.com/de.svg"
  }
];

const OurLiveLocation = () => {
  return (
    <div className="location-section-wrapper">
      <CentralizedSection heading="OUR" subText="live locations" />
      <div className="location-container">
        {locations.map((loc, index) => (
          <div key={index} className="location-card">
            <div className="map-frame">
               <iframe 
                src={loc.mapLink}
                width="100%" 
                height="250" 
                style={{ border: 0, borderRadius: '3rem' }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${loc.country}`}
              ></iframe>
            </div>
            <div className="location-info">
              <h3 className="location-title" style={{ display: 'flex', alignItems: 'center' }}>
                {loc.icon && <img src={loc.icon} alt="flag" style={{ width: '3rem', marginRight: '1rem', borderRadius: '1px', objectFit: 'cover' }} />}
                {loc.country}
              </h3>
              <p className="location-address">{loc.address}</p>
              <p className="location-phone">
                <strong>Phone:</strong> {loc.phone}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurLiveLocation;
