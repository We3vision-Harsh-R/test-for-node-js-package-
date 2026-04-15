import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import "./Navbar.css";
import weBugMateLogo from "../../../assets/images/WeBugMate 1920 (2X).png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("#");
  const companyDropdownRef = useRef(null);
  const navRef = useRef(null);

  useEffect(() => {
    setActiveHash(window.location.hash || "#");
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    const handleHashChange = () => setActiveHash(window.location.hash || "#");
    
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("hashchange", handleHashChange);
    document.addEventListener("mousedown", handleClickOutside);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("hashchange", handleHashChange);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const isCompanyActive = [
    "#about-us",
    "https://investor.webugmate.com/",
    "#what-we-done",
    "#blog",
    "#join-waitlist",
    "#Career",
    "#privacy-policy",
  ].includes(activeHash);

  return (
    <nav ref={navRef} className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <a
          href="#"
          className="logo-link"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
            setIsMobileMenuOpen(false);
          }}
        >
          <img
            src={weBugMateLogo}
            alt="WeBugMate"
            className="logoHOME"
          />
        </a>

        {/* Mobile Toggle */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Nav Menu Content */}
        <div className={isMobileMenuOpen ? "nav-menu-wrapper open" : "nav-menu-wrapper"}>
          {/* Nav Links */}
          <div className="nav-links">
            {[
              ["#", "Home"],
              ["#pricings", "Pricings"],
              ["#features-page", "Features"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className={activeHash === href ? "nav-link active" : "nav-link"}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {label}
              </a>
            ))}

            {/* Company Dropdown */}
            <div
              ref={companyDropdownRef}
              className="company-dropdown"
              onMouseEnter={() => setIsCompanyDropdownOpen(true)}
              onMouseLeave={() => setIsCompanyDropdownOpen(false)}
            >
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setIsCompanyDropdownOpen(!isCompanyDropdownOpen);
                }}
                className={isCompanyActive ? "company-dropdown-trigger active" : "company-dropdown-trigger"}
              >
                Company{" "}
                <span className={isCompanyDropdownOpen ? "dropdown-arrow open" : "dropdown-arrow"}>
                  ▼
                </span>
              </a>

              {isCompanyDropdownOpen && (
                <div className="dropdown-menu-wrapper">
                  <div className="dropdown-container">
                    {[
                      ["#about-us", "About Us"],
                      ["https://investor.webugmate.com/", "Investors"],
                      ["#what-we-done", "What We Done"],
                      ["#blog", "Blog"],
                      ["#join-waitlist", "Join Waitlist"],
                      ["#privacy-policy", "Privacy Policy"],
                    ].map(([href, label], index, arr) => (
                      <a
                        key={href}
                        href={href}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          setIsCompanyDropdownOpen(false);
                        }}
                        className={activeHash === href ? "dropdown-item active" : "dropdown-item"}
                      >
                        {label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* joinwaitlist Button */}
          <a
            href="#join-waitlist"
            onClick={() => setIsMobileMenuOpen(false)}
            className="waitlist-button"
          >
            Join the Waitlist
          </a>
          
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
