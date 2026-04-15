import { useState, useEffect } from 'react';
import './App.css'

// NAVBAR
import Navbar from './components/Layout_Components/Navbar/Navbar.jsx';

// FOOTER
import Footer from './components/Layout_Components/Footer/Footer.jsx';

// HOME PAGE
import HomePage from './pages/HomePage/Home_Page.jsx';

// PRICINGS PAGE
import PricingPage from './pages/PricingPage/Pricing_Page.jsx';

// FEATURES PAGE
import FeaturesPage from './pages/FeaturesPage/PlatformFeatures_Page.jsx';

// ABOUT US PAGE
import AboutUsPage from './pages/AboutUsPage/AboutUs_Page.jsx';

// WHAT WE DONE PAGE
import WhatWeDonePage from './pages/WhatWeDonePage/WhatWeDone_Page.jsx';

// BLOGS PAGE
import BlogsPage from './pages/BlogsPage/Blogs_Page.jsx';

// JOIN WAITLIST PAGE
import JoinWaitlist from './pages/JoinWaitlistPage/JoinWaitlist_Page';

// PRIVACY POLICY PAGE
import YourPrivacy from './pages/PrivacyPolicyPage/Privacy_Policy_Page';

// MOBILE BOTTOM NAVBAR
import MobileBottomNav from './components/Layout_Components/MobileBottomNavBar/MobileBottomNav.jsx';



// index css
import './index.css'

function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash || '#');

  useEffect(() => {
    window.scrollTo(0, 0); // Scroll to top on initial load directly to a route
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#');
      window.scrollTo(0, 0); // Scroll to top when route changes via hash
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const renderContent = () => {
    switch (currentHash) {
      case '#about-us':
        return <AboutUsPage />;
      case '#features-page':
        return <FeaturesPage />;
      case '#blog':
        return <BlogsPage />;
      case '#join-waitlist':
        return <JoinWaitlist />;
      case '#privacy-policy':
        return <YourPrivacy />;
      case '#pricings':
        return <PricingPage />;
      case '#investors':
        return <a href="https://investor.webugmate.com/" target="_blank">Investors</a>;
      case '#what-we-done':
        return <WhatWeDonePage />;
      case '':
      case '#':
      default:
        // Render home page for explicit anchors (like #home) or default route
        return (
          <>
            <HomePage />
          </>
        );
    }
  };

  return (
    <div className='app-container'>
      <Navbar />
      <div className="page-content">
        {renderContent()}
      </div>
      <Footer />
      <MobileBottomNav />
    </div>
  )
}

export default App