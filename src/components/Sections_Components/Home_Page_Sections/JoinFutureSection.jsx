import React from 'react';
import JoinFutureText from '../../../components/CenterText_Logic/TheFuture';
import './JoinFutureSection.css';

const JoinFutureSection = () => {
    return (
        <section className="jfs-wrapper">
            <div className="jfs-box">
                <JoinFutureText />

                <p className="jfs-desc">
                    Join our waitlist to get exclusive entry to core features and AI-powered help.
                </p>

                <a href="#join-waitlist" className="jfs-btn" style={{ textDecoration: 'none', display: 'inline-block' }}>
                    Join the Waitlist
                </a>
            </div>
        </section>
    );
};

export default JoinFutureSection;
