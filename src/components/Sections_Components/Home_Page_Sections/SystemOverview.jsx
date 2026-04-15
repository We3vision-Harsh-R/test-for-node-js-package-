import '../Home_Page_Sections/SystemOverview.css';

import { motion } from "framer-motion";
import { LayoutDashboard, ShieldCheck, BrainCircuit } from "lucide-react";
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';
const SystemOverview = () => {

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            }
        }
    };

    const cardVariants = {
        hidden: {
            opacity: 0,
            y: 50,
            scale: 0.9
        },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15,
                duration: 0.6
            }
        }
    };

    return (
        <section
            className="section-padding section-padding-dark system-overview-section"
            id="about"
        >
            <div className="container system-overview-container">
                <div className="system-overview-header">
                    <span className="system-overview-subtitle">
                        SYSTEM OVERVIEW
                    </span>

                    {/* Center Banner */}
                    <CentralizedSection heading="CENTRALIZED" subText="intelligence for modern teams" />

                    <p className="system-overview-description">
                        WeBugMate is more than just a task manager. It's a role-based project ecosystem designed to streamline workflows through structured automation and AI assistance.
                    </p>
                </div>

                {/* 3 boxes */}
                <div className='features-grid features-grid-dark'>
                    <motion.div
                        className="system-overview-box-grid"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.2 }}
                    >

                        {/* Card 1 */}
                        <motion.div
                            className="system-overview-box-card"
                            variants={cardVariants}
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="system-overview-box-icon">
                                <motion.div
                                    whileHover={{ rotate: 0 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <LayoutDashboard size={44} strokeWidth={1.5} />
                                </motion.div>
                            </div>

                            <h3 className="system-overview-box-title">Centralized Hub</h3>

                            <p className="system-overview-box-desc">
                                A unified dashboard that consolidates projects, tasks, and communications into a single point of truth.
                            </p>
                        </motion.div>


                        {/* Card 2 */}
                        <motion.div
                            className="system-overview-box-card"
                            variants={cardVariants}
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="system-overview-box-icon">
                                <motion.div
                                    animate={{ scale: [1 ] }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                >
                                    <ShieldCheck size={44} strokeWidth={1.5} />
                                </motion.div>
                            </div>

                            <h3 className="system-overview-box-title">RBAC Control</h3>

                            <p className="system-overview-box-desc">
                                Granular role-based access control ensuring every user sees only what's necessary for their role.
                            </p>
                        </motion.div>


                        {/* Card 3 */}
                        <motion.div
                            className="system-overview-box-card"
                            variants={cardVariants}
                            whileHover={{ scale: 1.05 }}
                        >
                            <div className="system-overview-box-icon">
                                <motion.div
                                    animate={{ y: [1] }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                >
                                    <BrainCircuit size={40} strokeWidth={1.5} />
                                </motion.div>
                            </div>

                            <h3 className="system-overview-box-title">AI Chat Engine</h3>

                            <p className="system-overview-box-desc">
                                Instant answers to project queries, technical roadblocks, and system navigation through our proprietary AI.
                            </p>
                        </motion.div>

                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default SystemOverview;