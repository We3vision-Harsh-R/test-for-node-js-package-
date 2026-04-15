import React from 'react';
import { Check } from 'lucide-react';
import '../Pricings_Page_Sections/PricingSection.css';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized'; 

const PricingCardsSection = () => {
    const plans = [
        {
            name: 'Bronze',
            subtitle: 'Starter (Free)',
            price: '$0',
            description: 'For solo founders & early-stage startups',
            features: [
                '1 Company (location Based)',
                'Up to 5 Users',
                'Basic Role-Based Access (Admin + Employee)',
                'General AI Chatbot',
                'Limited Project Chatbot',
                '50 AI Queries per day',
                'Local Memory (Limited Storage)',
                'Basic Document Upload (Max 10 docs)',
                'Standard Encryption (In Transit)'
            ],
            buttonText: 'Get Started Free',
            buttonClass: 'btn-primary'
        },
        {
            name: 'Silver',
            subtitle: 'Growth Plan',
            price: '$29',
            description: 'For small agencies & growing teams',
            features: [
                '1 Organization (with 2-branch location)',
                'Up to 25 Users',
                'Full RBAC (Admin, HR, Manager, Employee)',
                'Project-Based AI Chatbot (Full Access)',
                '500 AI Queries per day',
                'Persistent Memory (Supabase-based)',
                'Advanced Filtering & Search',
                '200 Document Upload Limit',
                'ChromaDB Optimized RAG',
                'Basic Analytics Dashboard',
                'Usage Tracking',
                'Encrypted Storage (At Rest + In Transit)',
                'API Access (Limited)'
            ],
            buttonText: 'Choose Silver',
            buttonClass: 'btn-primary'
        },
        {
            name: 'Gold',
            subtitle: 'Enterprise Intelligence',
            price: '$99',
            description: 'For large companies & enterprises',
            features: [
                '1 Organization (with 5-branch location)',
                '50 Users',
                'Multi-Department Role Hierarchy',
                'Advanced AI Routing Engine (Prototype 2 Logic)',
                'Unlimited AI Queries (Fair Usage Policy)',
                'Advanced RAG + Multi-source Intelligence',
                'Organization-wide Memory Graph',
                'Advanced Analytics & Usage Insights',
                'Audit Logs & Activity Tracking',
                'Fine-Grained Permission Control',
                'Custom AI Model Temperature Control',
                'Web Search Integration',
                'Data Isolation Enforcement',
                'Priority Support',
                'Onboarding Assistance',
                'Security Monitoring'
            ],
            buttonText: 'Choose Gold',
            buttonClass: 'btn-primary'
        }
    ];

    const customPlan = {
        name: 'Exclusive',
        subtitle: 'Custom Plan-Tailored Enterprise Solution',
        price: 'Custom',
        description: 'Advanced security, deep integration, and custom AI workflows.',
        columns: [
            [
                'Custom Organization setup',
                'On-Premise Deployment',
                'Multi-Organization Support',
                'Compliance Support (ISO / SOC-2 readiness)',
                'Custom SLA Agreement'
            ],
            [
                'Custom AI Architecture',
                'Custom LLM Provider',
                'Custom AI Guardrails',
                'Custom API Integrations'
            ],
            [
                'Dedicated Server Deployment',
                'Dedicated Database Cluster',
                'Dedicated Account Manager',
                'White-Label Branding'
            ]
        ],
        buttonText: 'Talk To Experts'
    };

    return (
        <div className="pricing-cards-section-wrapper">
            <h3 className="pricing-title">PRICING</h3>
            <div className="scalable-wrapper ">
                <CentralizedSection className="price-text" heading="SCALABLE PLANS" subText="for scaling teams" />
            </div>
            <p className="pricing-subtitle">
                Simple, transparent pricing to power your team's productivity.
            </p>

            <div className="pricing-container">
                {/* Standard Plans */}
                <div className="pricing-cards">
                    {plans.map((plan, index) => (
                        <div key={index} className="pricing-card">
                            <div className="pricing-header">
                                <h4 className="plan-name">{plan.name}</h4>
                                <p className="plan-subtitle">{plan.subtitle}</p>
                                <div className="plan-price">
                                    <span className="price-amount">{plan.price}</span>
                                    <span className="price-period">/mo</span>
                                </div>
                                <p className="plan-desc">{plan.description}</p>
                            </div>

                            <div className="pricing-features">
                                {plan.features.map((feature, fIndex) => (
                                    <div key={fIndex} className="feature-item">
                                        <Check className="check-icon" size={16} strokeWidth={3} />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <div className="pricing-footer">
                                <a href="#join-waitlist" className={`plan-button ${plan.buttonClass}`} style={{ textDecoration: 'none', display: 'block' }}>
                                    {plan.buttonText}
                                </a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Custom Plan (Wide Card) */}
                <div className="pricing-card custom-card">
                    <div className="custom-header">
                        <h4 className="plan-name">{customPlan.name}</h4>
                        <p className="plan-subtitle">{customPlan.subtitle}</p>
                        <h2 className="custom-price">{customPlan.price}</h2>
                        <p className="plan-desc">{customPlan.description}</p>
                    </div>

                    <div className="custom-features-grid">
                        {customPlan.columns.map((col, colIndex) => (
                            <div key={colIndex} className="custom-features-col">
                                {col.map((feature, fIndex) => (
                                    <div key={fIndex} className="feature-item">
                                        <Check className="check-icon" size={16} strokeWidth={3} />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>

                    <div className="pricing-footer custom-footer">
                        <a href="#join-waitlist" className="plan-button btn-primary custom-btn" style={{ textDecoration: 'none', display: 'block' }}>
                            {customPlan.buttonText}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingCardsSection;
