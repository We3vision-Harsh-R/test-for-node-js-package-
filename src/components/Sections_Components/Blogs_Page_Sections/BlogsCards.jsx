import React from 'react'; 
import './BlogsCards.css'; 

const BlogsCards = () => {
    const blogCards = [
        { id: 1, title: 'Understanding the Core Purpose of WeBugMate', description: 'WeBugMate is not just another chatbot. It is a role-based AI-powered internal knowledge and project intelligence system designed for organizations that want structured project visibility, secure role-based access control, and AI integrated with company data.' },
        { id: 2, title: 'Who Is WeBugMate For?', description: 'WeBugMate is designed for organizations that experience repeated internal questions, confusion in roles, lack of centralized data, security concerns, and scaling coordination challenges.' },
        { id: 3, title: 'WeBugMate for Startup Founders', description: 'Startups face chaos during early growth. WeBugMate helps founders reduce repeated questions, centralize project knowledge, implement structured AI systems early, and build scalable internal architecture.' },
        { id: 4, title: 'WeBugMate for IT Companies & Software Agencies', description: 'IT companies manage multiple projects, clients, and confidential data. WeBugMate ensures role-based responses, secure filtering, controlled data retrieval, and professional AI-powered support systems.' },
        { id: 5, title: 'WeBugMate for Growing Teams (5–100 Employees)', description: 'As teams grow, documentation and visibility issues increase. WeBugMate acts as an internal AI knowledge base answering structured project, role, and company queries securely.' },
        { id: 6, title: 'WeBugMate for Project Managers', description: 'Project managers reduce repetitive communication by updating structured project data once. Team members can retrieve summaries and status updates directly through AI.' },
        { id: 7, title: 'WeBugMate for HR Teams', description: "HR teams can manage employee roles, permissions, onboarding knowledge, and structured access visibility securely using WeBugMate's role-based architecture." },
        { id: 8, title: 'WeBugMate for Security-Focused Organizations', description: 'Built with server-side RBAC, default-deny logic, secure API layer, and structured database filtering, WeBugMate ensures enterprise-grade AI governance and protection.' },
        { id: 9, title: 'WeBugMate for Companies Moving Towards AI Adoption', description: "Many companies want AI but don't know how to implement it securely. WeBugMate acts as a controlled AI gateway, integrating with internal databases and providing structured intelligence routing." },
        { id: 10, title: 'Who Should Not Use WeBugMate?', description: "WeBugMate may not be necessary if you're a solo freelancer with no team, have only one active project, or don't need structured access control. WeBugMate is built for structured teams." },
        { id: 11, title: 'Why Generic AI Tools Are Not Enough', description: "Generic AI tools don't enforce internal role restrictions or integrate securely with company databases. WeBugMate operates inside your organizational ecosystem with structured control." },
        { id: 12, title: 'The Vision Behind WeBugMate', description: "WeBugMate is developed by We3vision, focused on building structured, secure AI infrastructure. The goal is to provide AI governance, control, structure, security, and scalability." },
        { id: 13, title: 'Ideal Customer Profile', description: "Best suited for IT companies, SaaS startups, digital agencies, and mid-sized tech firms (5–200 employees) implementing structured AI systems in technology, software development, and consulting." },        
        { id: 14, title: 'Realistic Use Case Example', description: 'An IT company with 25 employees and 8 projects implements WeBugMate. Admin controls access, HR sees only HR-relevant data, developers see assigned projects, and managers get summary insights.' },
        { id: 15, title: 'Business Benefits Summary', description: 'Using WeBugMate leads to reduced repetitive communication, improved productivity, controlled access, faster onboarding, centralized intelligence, and professional AI adoption.' },
        { id: 16, title: 'Final Conclusion', description: 'If your organization struggles with repeated questions, growing team complexity, AI security concerns, and lack of centralized intelligence — WeBugMate is designed for you. Built by We3vision and soon available at webugmate.com.' }
    ];

    return (
        <>
                <div className="blog-cards-main-container">
                    <div className="blog-grid-container">
                    {blogCards.map((card) => (
                        <div key={card.id} className="blog-grid-card">
                            <div className="blog-card-number">{card.id}</div>
                            <h2 className="blog-card-title">{card.title}</h2>
                            <p className="blog-card-description">{card.description}</p>
                        </div>
                    ))}
                </div>  
                </div>     

            {/* border */}
            <div className="blog-foot-line">
            </div>

            {/* footer text */}
            <div className="blog-foot">
                <div>
                    <p>Developed by <span className="highlight-pink">We3vision</span></p>
                </div>
            </div>
        </>
    );
};

export default BlogsCards;