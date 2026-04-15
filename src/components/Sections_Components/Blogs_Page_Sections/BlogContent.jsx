import React from 'react'; 
import './BlogContent.css';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';

const BlogContent = () => {
    

    return (
        <div className="blog-page"> 
            <CentralizedSection heading="OUR" subText="blog" />

            <div className="blog-content">
                <h1 className="blog-title">
                    Who Is  
                    <span className="highlight-our-white"> We</span>
                    <span className="highlight-pink">Bug</span>
                    <span className="highlight-our-white">Mate </span>  
                    For?
                </h1>

                <h3 className="blog-subtitle">
                    <i>A Complete Guide to Understanding Whether WeBugMate Is the Right AI Solution for Your Organization</i>
                </h3>

                <p className="blog-paragraph">
                    In today's fast-moving digital ecosystem, businesses are no longer struggling because of lack of tools. They are struggling because of too many disconnected tools, scattered data, repeated questions, unclear ownership, and poor internal visibility.
                </p>

                <p className="blog-paragraph">
                    Artificial Intelligence is everywhere. Chatbots are everywhere. SaaS tools are everywhere.
                </p>

                <p className="blog-highlight-question">
                    But the real question is: Who actually needs WeBugMate?
                </p>

                <p className="blog-paragraph">
                    Is it for startups? Is it for enterprises? Is it for IT companies? Is it for HR teams? Is it for project managers?
                </p>

                <p className="blog-paragraph">
                    This detailed guide explains exactly who WeBugMate is built for, what problems it solves, and how it is different from generic AI tools available in the market.
                </p>
 
                <div className="blog-first-card">
                    <p>
                        WeBugMate is a product developed by <a target="_blank" className="highlight-pink " href="https://we3vision.com">We3vision</a> (we3vision.com), a technology company focused on building structured, secure, and scalable AI systems for organizations. The future product website will be available at <span className="highlight-pink">webugmate.com</span>.
                    </p>
                </div>
                
            </div>
        </div>
    );
};

export default BlogContent;