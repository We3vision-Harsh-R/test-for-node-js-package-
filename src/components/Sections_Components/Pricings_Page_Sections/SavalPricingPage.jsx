import React from 'react';
import '../Pricings_Page_Sections/PricingSection.css'; 
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';

 const SavalPricingPage = () => {

    const faqData = [
        {
            num: '1',
            title: 'What is the difference between Bronze, Silver, and Gold plans?',
            descriptions: [
                'Bronze is designed for small teams with basic AI usage, while Silver supports growing organizations with advanced RAG and persistent memory.',
                'Gold delivers enterprise-grade AI routing, unlimited queries (fair usage), advanced analytics, and full security controls.'
            ]
        },
        {
            num: '2',
            title: 'What does AI query limit mean?',
            descriptions: [
                'AI query limit refers to the number of AI-powered interactions your organization can perform per day.',
                'Each chatbot request, document analysis, or intelligent routing action counts as one query.'
            ]
        },
        {
            num: '3',
            title: 'How secure is our organizational data?',
            descriptions: [
                'All data is encrypted in transit, and higher plans include encryption at rest with strict role-based access control.',
                'Gold and Custom plans add audit logs, activity tracking, and enterprise-level data isolation.'
            ]
        },
        {
            num: '4',
            title: 'What is RAG and how does it improve AI responses?',
            descriptions: [
                'RAG enables the AI to retrieve relevant organizational documents before generating responses.',
                'This ensures accurate, context-aware, and knowledge-driven outputs instead of generic answers.'
            ]
        },
        {
            num: '5',
            title: 'Can the platform be deployed on-premise?',
            descriptions: [
                'Yes, the Custom plan allows full on-premise deployment within your private infrastructure.',
                'This ensures complete control over data security, compliance, and internal governance.'
            ]
        },
        {
            num: '6',
            title: 'Can the platform integrate with existing systems?',
            descriptions: [
                'Our platform supports API-based integrations to connect with HR, project, and internal systems.',
                'Higher plans also include custom API integrations, web search integration, and white-label options.'
            ]
        }
    ];

    return (
       <div>
        <CentralizedSection heading="SAVAL" subText="javab" />

            <p className='faq-description'>Everything you need to know about our pricing plans</p>

            <div className='faq-javab-box'>
                {faqData.map((faq, index) => (
                    <div key={index} className='faq-javab-card'>
                        <div className='faq-javab-flex'>
                            <div className='cardNumBox'>{faq.num}</div>
                            <div className='card-text-content'>
                                <h3 className='cardTitle'>{faq.title}</h3>
                                {faq.descriptions.map((desc, i) => (
                                    <p key={i} className='cardDescription'>{desc}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

       </div>
    );
};

export default SavalPricingPage;
