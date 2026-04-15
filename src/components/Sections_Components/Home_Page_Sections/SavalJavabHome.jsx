import React, { useState } from 'react';
import './SavalJavabHome.css';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';

const faqs = [
  {
    q: "What is WeBugMate?",
    a: "WeBugMate is an AI-powered project workspace for managing bugs, feedback, and tasks in one secure platform."
  },
  {
    q: "WeBugMate is for?",
    a: "It is built for startups, development teams, remote workers, and project managers looking for a streamlined workflow."
  },
  {
    q: "Why do teams use WeBugMate?",
    a: "Teams use it to consolidate their bug tracking, automate scrum processes, and improve cross-team collaboration."
  },
  {
    q: "What features does WeBugMate provide?",
    a: "AI-Powered Chat, Secure Multi-Tenancy, SaaS Plan Management, Scrum Automation, RBAC Control, and Co-Workspaces."
  },
  {
    q: "Who manages projects, tasks, and permissions?",
    a: "Project managers and Workspace Admins have complete control over roles, tasks, and user permissions via RBAC."
  },
  {
    q: "How does the AI-powered task assignment work?",
    a: "Our AI analyzes the context of a reported bug or user feedback and automatically assigns it to the most relevant team member based on past tasks and expertise."
  },
  {
    q: "Is my project data secure?",
    a: "Yes, we use secure multi-tenancy and enterprise-level encryption to ensure that your project data always remains safe and isolated."
  },
  {
    q: "Can I integrate with my existing CI/CD tools?",
    a: "Absolutely. WeBugMate provides extensive API access and native integrations with popular CI/CD and version control systems."
  },
  {
    q: "Does WeBugMate offer a free trial?",
    a: "Yes, we offer a 14-day free trial on all our premium plans so you can test all features before committing."
  },
  {
    q: "How can I manage my SaaS plans with WeBugMate?",
    a: "You can easily upgrade, downgrade, or customize your SaaS subscription plans directly from the billing dashboard."
  },
  {
    q: "What is Co-Workspace and how does it help?",
    a: "Co-Workspace allows multiple cross-functional teams to collaborate simultaneously within a single overarching environment."
  },
  {
    q: "How does WeBugMate help in Scrum Automation?",
    a: "It provides automated sprint planning, backlog grooming suggestions, and real-time burndown chart generations to streamline your agile processes."
  }
];

const SavalJavabHome = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const toggleOpen = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const visibleFaqs = showAll ? faqs : faqs.slice(0, 5);

  return (
    <div className="faq-section-wrapper faq-full-section">
      {/* FAQ section main Heading */}
      <CentralizedSection heading="SAVAL" subText="javab" />
      <div className="faq-container">
        <div className="faq-list">
          {visibleFaqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`faq-item ${isOpen ? 'open' : ''}`}
              onClick={() => toggleOpen(index)}
            >
              <div className="faq-question-area">
                <h3 className="faq-question">{faq.q}</h3>
                <span className="faq-icon">{isOpen ? '×' : '+'}</span>
              </div>
              
              <div
                className="faq-answer-area"
                style={{
                  maxHeight: isOpen ? '500px' : '0',
                  opacity: isOpen ? 1 : 0,
                  overflow: 'hidden',
                  transition: 'all 0.3s ease-in-out',
                }}
              >
                {isOpen && <div className="faq-divider"></div>}
                <div className="faq-answer">
                  <p>{faq.a}</p>
                </div>
              </div>
            </div>
          );
        })}

        <div className="faq-btn-container">
          {!showAll ? (
            <button className="faq-view-more" onClick={() => setShowAll(true)}>
              View More <span>▼</span>
            </button>
          ) : (
            <button className="faq-view-more" onClick={() => {
              setShowAll(false);
              // Optional: Scroll back to the top of the Saval section for better UX
            }}>
              View Less <span>▲</span>
            </button>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};

export default SavalJavabHome;
