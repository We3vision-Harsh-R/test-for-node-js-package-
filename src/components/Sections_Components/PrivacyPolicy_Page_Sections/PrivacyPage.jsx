import React from "react"; 
import PixelCard from "./PixelCard";
import "./PrivacyPage.css";
import CentralizedSection from "../../../components/CenterText_Logic/Centalized";

// Privacy Policy Page
const YourPrivacy = () => {
  return (
    <div className="privacy-page-wrapper">
      <CentralizedSection heading="YOUR PRIVACY" subText="is our priority"/>
      
      <div className="privacy-card-container">
        {/* Pass custom brand colors to the PixelCard */}
        <PixelCard 
            variant="pink" 
            className="privacy-card"
        >

          <div className="card-content">
            <p>
              At <strong>WeBugMate</strong> by <strong>We3vision Private Limited</strong>, we are fully committed to protecting your privacy and securing your business and client information. Our platform is built with strict privacy architecture to ensure that your sensitive project data remains confidential and accessible only to authorized team members.
            </p>
            <p>
             WeBugMate is designed specifically to <strong>Protect internal client requirements</strong>, confidential discussions, and sensitive project details. Through <strong>structured role-based access control</strong>, each team member can access only the information relevant to their responsibilities ensuring that restricted data never reaches unauthorized individuals.
            </p>
            <p>
             We maintain secure data handling practices, <strong>encrypted communication protocols</strong>, and controlled access systems to safeguard your information across all workspaces and projects. We process data only for project management, collaboration, communication, and platform functionality purposes, and never for advertising or unauthorized data usage.
            </p>
            <p>
             In accordance with <strong>GDPR data protection principles</strong>, WebugMate acts as a data processor for the information stored within the platform, while the client or organization using WebugMate acts as the data controller. We process data only based on client instructions and for legitimate business and project management purposes.
            </p>
            <p>We implement appropriate technical and <strong>Organizational Security</strong> measures including secure servers, encrypted communication, access control systems, and monitoring mechanisms to protect data against unauthorized access, loss, misuse, or disclosure.</p>

            <p><strong>We believe in transparency and trust.</strong></p> 

            <p><b className="light-bold-privacy">We do not sell, trade, or share your data with third parties</b> for advertising or monetary purposes. Your data remains yours — fully protected within our secure ecosystem.</p>

            <p>Users and organizations using WebugMate have the right to request access, correction, or deletion of their data where applicable, in compliance with <strong>data protection regulations including GDPR</strong>. Upon request or termination of services, data can be exported or permanently deleted from our systems where technically feasible.</p>

            <p>In the event of any data security incident or breach, we will take immediate action to secure the system and notify affected parties as required under applicable data protection laws.</p>


            <p>
              Our commitment to privacy is not optional.<br/>
              It is built into the core of <strong>WebugMate</strong>.
            </p>
          </div>

        </PixelCard>
      </div>
    </div>
  );
};

export default YourPrivacy;