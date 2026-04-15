import React from 'react';
import { Linkedin, Instagram } from 'lucide-react';
import './Footer.css';
import logo from '../../../assets/images/WeBugMate 1920 (2X).png';


const Footer = () => {
    return (
        <footer className="footer-wrap">
            <div className="footer-container">
                {/* Left Card */}
                <div className="footer-qr-card">
                    <p className="footer-qr-top-text">Scan the QR Code to</p>
                    <p className="footer-qr-bold-text">Follow WeBugMate</p>
                    <div className="footer-qr-img-box">
                        <a href="https://www.instagram.com/webugmate/" target="_blank" rel="noopener noreferrer">
                            <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.instagram.com/webugmate/" alt="Instagram QR Code" />
                        </a>
                    </div>
                    <a href="https://www.instagram.com/webugmate/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                        <button className="footer-qr-btn">FOLLOW</button>
                    </a>
                    <div className="footer-bottom mobile-only" style={{ marginTop: '5rem', fontSize: '1.2rem', color: '#a0a0b0' }}>
                        <p>© 2026 Webugmate. All rights reserved.<br />Powered by We3vision Private Limited. v.9.28.1</p>
                    </div>
                </div>

                {/* Right Content */}
                <div className="footer-content">
                    <div className="footer-links-grid">

                        <div className="footer-col-brand">
                            {/* <h2 className="footer-logo desktop-logo">We<strong>Bug</strong>Mate</h2> */}
                            <img src={logo} alt="webugmate logo" className="footer-logo mobile-logo" />
                            <p className="footer-desc">Webugmate empowers teams with AI-driven knowledge and support.
                                It centralizes information with secure and structured access.
                                Helping organizations work smarter, faster, and better.</p>
                            <div className="footer-socials">
                                <a href="https://in.linkedin.com/company/we3visionprivatelimited" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                                    <Linkedin size={20} strokeWidth={1.5} />
                                </a>
                                <a href="https://www.instagram.com/webugmate/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                                    <Instagram size={20} strokeWidth={1.5} />
                                </a>
                            </div>
                        </div>

                        <div className="footer-col">
                            <h4>FEATURES</h4>
                            <ul>
                                <li>AI-Powered Chat</li>
                                <li>Secure Multi-Tenancy</li>
                                <li>SaaS Plan Management</li>
                                <li>Scrum Automation</li>
                                <li>RBAC Control</li>
                                <li>Co-Workspace</li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>WHO CAN USE</h4>
                            <ul>
                                <li>Startups & Founders</li>
                                <li>Development Teams</li>
                                <li>Remote & Distributed Teams</li>
                                <li>Project Managers</li>
                            </ul>
                        </div>
                        <div className="footer-col">
                            <h4>COMPANY</h4>
                            <ul>
                                <li><a href="#about-us" onClick={() => window.scrollTo(0, 0)}>About Webugmate</a></li>
                                <li><a href="https://we3vision.com/" target='_blank'>About We3vision</a></li>
                                <li><a href="#join-waitlist" onClick={() => window.scrollTo(0, 0)}>Contact Us</a></li>
                                <li><a href="#privacy-policy" onClick={() => window.scrollTo(0, 0)}>Privacy Policy</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="footer-bottom desktop-only">
                        <p>© 2026 Webugmate. All rights reserved. Powered by We3vision Private Limited. v.9.28.1</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;