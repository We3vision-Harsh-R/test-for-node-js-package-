import React from 'react';
import './FeaturesPage.css';

import { FaBrain, FaShieldAlt, FaLock, FaChartLine, FaTools, FaClipboardCheck, FaSitemap } from 'react-icons/fa';
import { RiBook2Fill } from 'react-icons/ri';   
 
const cardsData = [
    {
        icon: <FaBrain size={32} color="#ec4899" />,
        title: "AI-Powered Intelligence Engine",
        subtitle: "Smart Automation Beyond Chat",
        features: [
            "Context-aware AI responses",
            "Dynamic question generation",
            "Prototype 2+ AI Routing Logic",
            "Multi-model support (Custom LLM Ready)",
            "Temperature control (Enterprise)",
        ],
    },
    {
        icon: <RiBook2Fill size={32} color="#ec4899" />,
        title: "Advanced RAG & Knowledge System",
        subtitle: "Intelligent Knowledge Retrieval",
        features: [
            "ChromaDB optimized RAG",
            "Multi-source document ingestion",
            "Persistent Supabase memory",
            "Organization-wide Memory Graph (Gold+)",
            "Smart filtering & semantic search",
        ],
    },
    {
        icon: <FaShieldAlt size={32} color="#ec4899" />,
        title: "Role-Based Access & Hierarchy",
        subtitle: "Granular Permission Control",
        features: [
            "Basic RBAC (Admin + Employee)",
            "HR / Manager / Department hierarchy",
            "Multi-department role architecture",
            "Fine-grained permission settings",
            "Data isolation enforcement",
        ],
    },
    {
        icon: <FaLock size={32} color="#ec4899" />,
        title: "Enterprise-Grade Security",
        subtitle: "Security-First Architecture",
        features: [
            "Encryption (In Transit + At Rest)",
            "Audit logs & activity tracking",
            "Usage monitoring",
            "Security monitoring (Enterprise)",
            "ISO / SOC-2 readiness support",
        ],
    },
    {
        icon: <FaClipboardCheck size={32} color="#ec4899" />,
        title: "Scrum Automation",
        subtitle: "Agile Execution at Scale",
        features: [
            "Sprint planning & tracking",
            "Automated task assignment",
            "Burndown chart generation",
            "Daily standup summaries (AI)",
            "Velocity & delivery reporting",
        ],
    },
    {
        icon: <FaSitemap size={32} color="#ec4899" />,
        title: "Co-Workspace",
        subtitle: "Unified Team Collaboration",
        features: [
            "Shared team workspaces",
            "Real-time collaboration tools",
            "Project & task management",
            "Integrated communication hub",
            "Role-based workspace access",
        ],
    },
    {
        icon: <FaChartLine size={32} color="#ec4899" />,
        title: "Analytics & Usage Insights",
        subtitle: "Make Data-Driven Decisions",
        features: [
            "AI usage tracking",
            "Query analytics dashboard",
            "Performance insights",
            "Organization-level reporting",
            "Advanced usage metrics (Gold+)",
        ],
    },
    {
        icon: <FaTools size={32} color="#ec4899" />,
        title: "Flexible Deployment & Integration",
        subtitle: "Built to Adapt to You",
        features: [
            "API access (Limited → Full)",
            "Web search integration",
            "On-premise deployment option",
            "Dedicated server deployment",
            "Custom AI architecture",
            "White-label branding",
        ],
    },
];

const PlatformCards = () => {
    return (
        <div className="platform-cards-grid"> 
            {cardsData.map((card, idx) => (
                <div className="platform-card" key={idx}>
                    <div className="platform-card-icon-wrap">
                        {card.icon}
                    </div>
                    <h3 className="platform-card-title">{card.title}</h3>
                    <p className="platform-card-subtitle">{card.subtitle}</p>
                    <ul className="platform-card-list">
                        {card.features.map((item, i) => (
                            <li key={i} className="platform-card-list-item">
                                <span className="platform-card-bullet" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
};

export default PlatformCards;
