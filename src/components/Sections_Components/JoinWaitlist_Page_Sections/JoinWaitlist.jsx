import React, { useState } from 'react';
import { Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
import './JoinWaitlist.css';
import CentralizedSection from '../../../components/CenterText_Logic/Centalized';
import { supabase } from '../../../utils/helper';

const JoinWaitlist = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    companyName: "",
    mobileNo: "",
    message: ""
  });
  const [toast, setToast] = useState({ show: false, message: "", type: "error" });

  const categories = ["Development", "Design", "Marketing", "Other"];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const showToast = (message, type = "error") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type }), 3000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { fullName, email, companyName, mobileNo, message } = formData;

    // Check for empty fields
    if (!fullName || !email || !companyName || !mobileNo || !message || !selectedCategory) {
      showToast("Please fill in all the fields.", "error");
      return;
    }

    // Name: 3 to 20 letters
    const nameRegex = /^[a-zA-Z\s]{3,20}$/;
    if (!nameRegex.test(fullName)) {
      showToast("Name must be between 3 and 20 letters.", "error");
      return;
    }

    // Email: @ and .com
    if (!email.includes('@') || !email.includes('.com')) {
      showToast("Email must contain '@' and '.com'.", "error");
      return;
    }

    // Company Name: min 3 letters excluding spaces
    if (companyName.replace(/\s/g, '').length < 3) {
      showToast("Company name must have at least 3 letters.", "error");
      return;
    }

    // Mobile Number: exactly 10 digits
    const mobileRegex = /^\d{10}$/;
    if (!mobileRegex.test(mobileNo)) {
      showToast("Mobile number must be exactly 10 digits.", "error");
      return;
    }

    // Message: 4-5 letters
    if (message.replace(/\s/g, '').length < 4 || message.replace(/\s/g, '').length > 100) {
      showToast("Message box must contain exactly 4 to 5 letters.", "error");
      return;
    }

    // 🚀 SUPABASE INSERT
    const { data, error } = await supabase
      .from('waitlist')
      .insert([
        {
          full_name: fullName,
          email: email,
          company_name: companyName,
          mobile_no: mobileNo,
          category: selectedCategory,
          message: message
        }
      ]);

    if (error) {
      if (error.message.includes("duplicate")) {
        showToast("Email already registered!", "error");
      } else {
        showToast(error.message, "error");
      }
    } else {
      showToast("Form submitted successfully!", "success");

      // reset form
      setFormData({
        fullName: "",
        email: "",
        companyName: "",
        mobileNo: "",
        message: ""
      });
      setSelectedCategory("");
    }
  };

  return (
    <div className="join-waitlist-page">
      <CentralizedSection heading="JOIN" subText="waitlist" />

      <div className="join-waitlist-container">
        {/* Left Side: Contact Information */}
        <div className="contact-info-section">
          <p className="subtitle">GETTING TOUCH</p>
          <h2 className="main-heading">
            Have a project in mind?<br />
            Let's bring it to life together!
          </h2>

          <div className="contact-cards">
            <div className="contact-card">
              <Phone size={20} className="contact-icon phone-icon" />
              <p>+91 7383216096  | +91 7600772240</p>
            </div>

            <div className="contact-card">
              <Mail size={20} className="contact-icon mail-icon" />
              <p>info@we3vision.com</p>
            </div>

            <div className="contact-card">
              <MapPin size={20} className="contact-icon location-icon" />
              <p> We3vision House, 1/396 A, Floor-00 Ishwar Sadan Bhim Kachchhi Mohalla, Nanpura Surat, Gujarat, India 395001</p>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="form-section">
          <form className="waitlist-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              className="form-input"
              value={formData.fullName}
              onChange={handleInputChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="form-input"
              value={formData.email}
              onChange={handleInputChange}
            />
            <input
              type="text"
              name="companyName"
              placeholder="Company Name"
              className="form-input"
              value={formData.companyName}
              onChange={handleInputChange}
            />
            <input
              type="tel"
              name="mobileNo"
              placeholder="Mobile No"
              className="form-input"
              value={formData.mobileNo}
              onChange={handleInputChange}
            />

            {/* Custom Dropdown */}
            <div className="custom-dropdown-container">
              <div
                className={`form-input custom-dropdown-header ${isOpen ? 'open' : ''} ${selectedCategory ? 'has-value' : ''}`}
                onClick={() => setIsOpen(!isOpen)}
              >
                <span>{selectedCategory || "Select Category"}</span>
                <ChevronDown className={`dropdown-arrow ${isOpen ? 'open' : ''}`} size={20} />
              </div>

              {isOpen && (
                <div className="custom-dropdown-list">
                  {categories.map((cat) => (
                    <div
                      key={cat}
                      className={`custom-dropdown-item ${selectedCategory === cat ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setIsOpen(false);
                      }}
                    >
                      {cat}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <textarea
              name="message"
              placeholder="Message"
              className="form-input form-textarea"
              rows="4"
              value={formData.message}
              onChange={handleInputChange}
            ></textarea>

            <button type="submit" className="submit-btn">Submit</button>
          </form>
        </div>
      </div>

      {toast.show && (
        <div className={`toast-notification ${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
};

export default JoinWaitlist;