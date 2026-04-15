import { Building2, User, Briefcase, Laptop } from 'lucide-react';
import { motion } from 'framer-motion'; 
import './BuildForScale.css';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';

const roles = [
    {
        icon: <Building2 size={36} color="#ec4899" strokeWidth={1.5} />,
        title: 'Organizations',
        desc: 'Scalable infrastructure from small startups to large enterprises.',
    },
    {
        icon: <User size={36} color="#ec4899" strokeWidth={1.5} />,
        title: 'Admin / HR',
        desc: 'Complete control over users, projects, and organizational structure.',
    },
    {
        icon: <Briefcase size={36} color="#ec4899" strokeWidth={1.5} />,
        title: 'Project Managers',
        desc: 'Advanced tracking, resource allocation, and progress monitoring.',
    },
    {
        icon: <Laptop size={36} color="#ec4899" strokeWidth={1.5} />,
        title: 'Devs & Teams',
        desc: 'Clear task distribution, automated workflows, and feedback loops.',
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: {  },
    }),
};

const BuildForScale = () => {
    return (
        <section className="bfs-section" id="who">

            {/* Top Label */}
            <p className="bfs-label">BUILT FOR SCALE</p>

            {/* DesignFor heading component */}
            <CentralizedSection heading="DESIGNED FOR" subText="every level" />

            {/* Description */}
            <p className="bfs-description">
                From individual developers to C-suite executives, WeBugMate adapts to the
                needs of every team member.
            </p>

            {/* Role Cards */}
            <div className="bfs-cards-wrapper">
                {roles.map((role, i) => (
                    <motion.div
                        key={i}
                        className="bfs-card"
                        custom={i}
                        variants={cardVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        whileHover={{ y: -6 }}
                        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                    >
                        {/* Glow blob */}
                        <div className="bfs-card-glow" />

                        {/* Icon */}
                        <div className="bfs-card-icon">
                            {role.icon}
                        </div>

                        <h4 className="bfs-card-title">{role.title}</h4>
                        <p className="bfs-card-desc">{role.desc}</p>
                    </motion.div>
                ))}
            </div>

        </section>
    );
};

export default BuildForScale;
