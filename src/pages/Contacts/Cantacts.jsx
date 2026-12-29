import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./contact.css";
import { fetchContactCompany } from "../../api/ExtraApi";
import {
  FaPaperPlane,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";

const Contacts = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    location: "",
    requiredment: "",
    budget: "",
    msg: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load Lord Icon script
  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://cdn.lordicon.com/lordicon-1.2.0.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2) return "Name must be at least 2 characters";
        return "";
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Invalid email";
        return "";
      case "phone":
        if (value && !/^\+?\d{10,12}$/.test(value.replace(/\D/g, "")))
          return "Invalid phone (10-12 digits)";
        return "";
      case "subject":
        if (!value.trim()) return "Subject is required";
        if (value.trim().length < 5) return "Subject must be at least 5 characters";
        return "";
      case "location":
        if (!value.trim()) return "Location is required";
        if (value.trim().length < 3) return "Location must be at least 3 characters";
        return "";
      case "requiredment":
        if (!value.trim()) return "Requirement is required";
        return "";
      case "budget":
        if (value && (isNaN(value) || value < 0)) return "Budget must be a positive number";
        return "";
      case "msg":
        if (!value.trim()) return "Message is required";
        if (value.trim().length < 10) return "Message must be at least 10 characters";
        return "";
      default:
        return "";
    }
  };

  const validateForm = () => {
    const errors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) errors[key] = error;
    });
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    setFormErrors((prev) => ({ ...prev, [id]: validateField(id, value) }));
  };

  const handleBlur = (e) => {
    const { id, value } = e.target;
    setFormErrors((prev) => ({ ...prev, [id]: validateField(id, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetchContactCompany(formData);
      toast.success("Message sent successfully!", {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "light",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        location: "",
        requiredment: "",
        budget: "",
        msg: "",
      });
      setFormErrors({});
    } catch (err) {
      console.error("Error submitting form:", err);
      setError(err.msg || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />

      <section className="position-relative">
        <div className="main_banner inner_banner">
          <figure>
            <img src="/assets/images/banner-01.jpg" alt="Banner" />
          </figure>
          <div className="inner_banner_text">
            <ul>
              <li>
                <span>Contact Us</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="contact-main">
        <div className="container">
          <div className="contact-grid">
            <div className="contact-info">
              <h2>Our Contact Details</h2>
              <div className="info-card">
                <div className="icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/zzcjjxew.json"
                    trigger="hover"
                    colors="primary:#4a6bff,secondary:#2a3f9d"
                    style={{ width: "50px", height: "50px" }}
                  ></lord-icon>
                </div>
                <div className="details">
                  <h3>Head Office</h3>
                  <p>
                    60, Jaigirghat Road, Khudiram Sarani,
                    <br /> Thakurpukur, Kolkata, West Bengal 700063
                  </p>
                </div>
              </div>
              <div className="info-card">
                <div className="icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/slduhdil.json"
                    trigger="hover"
                    colors="primary:#4a6bff,secondary:#2a3f9d"
                    style={{ width: "50px", height: "50px" }}
                  ></lord-icon>
                </div>
                <div className="details">
                  <h3>Phone Numbers</h3>
                  <p>+91 6289933153</p>
                </div>
              </div>
              <div className="info-card">
                <div className="icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/rhvddzym.json"
                    trigger="hover"
                    colors="primary:#4a6bff,secondary:#2a3f9d"
                    style={{ width: "50px", height: "50px" }}
                  ></lord-icon>
                </div>
                <div className="details">
                  <h3>Email Address</h3>
                  <p>contact@classifyproperty.com</p>
                </div>
              </div>
              <div className="info-card">
                <div className="icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/wxnxiano.json"
                    trigger="hover"
                    colors="primary:#4a6bff,secondary:#2a3f9d"
                    style={{ width: "50px", height: "50px" }}
                  ></lord-icon>
                </div>
                <div className="details">
                  <h3>Business Hours</h3>
                  <p>
                    Monday - Friday: 9AM - 6PM
                    <br />
                    Saturday: 10AM - 4PM
                    <br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
              <div className="info-card">
                <div className="icon">
                  <lord-icon
                    src="https://cdn.lordicon.com/ivayzoru.json"
                    trigger="hover"
                    colors="primary:#4a6bff"
                    style={{ width: "50px", height: "50px" }}
                  ></lord-icon>
                </div>
                <div className="details">
                  <h3>Follow Us</h3>
                  <div className="social-links">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                    >
                      <FaFacebookF />
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      style={{background:"#f011d0"}}
                    >
                      <FaInstagram />
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      style={{background:"#000"}}
                    >
                      <FaTwitter />
                    </a>
                    <a
                      href="https://linkedin.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      style={{background:"#0a66c2"}}
                    >
                      <FaLinkedinIn />
                    </a>
                    <a
                      href="https://youtube.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon"
                      style={{background:"#ff0000"}}
                    >
                      <FaYoutube />
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="contact-form">
              <h2>Send Us a Message</h2>
              {error && <div className="error-message">{error}</div>}
              <form id="contactForm" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Name *</label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                    {formErrors.name && (
                      <span className="error-text">{formErrors.name}</span>
                    )}
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      required
                    />
                    {formErrors.email && (
                      <span className="error-text">{formErrors.email}</span>
                    )}
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="phone">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {formErrors.phone && (
                    <span className="error-text">{formErrors.phone}</span>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject *</label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                  />
                  {formErrors.subject && (
                    <span className="error-text">{formErrors.subject}</span>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="location">Preferred Location *</label>
                  <input
                    type="text"
                    id="location"
                    value={formData.location}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                  />
                  {formErrors.location && (
                    <span className="error-text">{formErrors.location}</span>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="requiredment">Requirement *</label>
                  <select
                    id="requiredment"
                    value={formData.requiredment}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                  >
                    <option value="">Select Requirement</option>
                    <option value="2bhk">2 BHK Luxury Apt</option>
                    <option value="3bhk">3 BHK Luxury Apt</option>
                    <option value="4bhk">4 BHK Luxury Apt</option>
                    <option value="Duplex/Double Decker">Duplex/Double Decker Apt</option>
                    <option value="Villa/Bungalows">Villa/Bungalows</option>
                    <option value="Land/Plot">Land/Plot</option>
                  </select>
                  {formErrors.requiredment && (
                    <span className="error-text">{formErrors.requiredment}</span>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="budget">Budget (INR)</label>
                  <input
                    type="number"
                    id="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    min="0"
                    step="1"
                  />
                  {formErrors.budget && (
                    <span className="error-text">{formErrors.budget}</span>
                  )}
                </div>
                <div className="form-group">
                  <label htmlFor="msg">Message *</label>
                  <textarea
                    id="msg"
                    rows="4"
                    value={formData.msg}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    required
                  ></textarea>
                  {formErrors.msg && (
                    <span className="error-text">{formErrors.msg}</span>
                  )}
                </div>
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? "Sending..." : "Send Message"}
                  <FaPaperPlane style={{ marginLeft: "8px" }} />
                </button>
              </form>
            </div>
          </div>
          <div className="map-section">
            <h2 className="text-start">Our Location</h2>
            <div
              className="map-container"
              style={{
                border: "2px solid black",
                borderRadius: "5px",
                boxShadow: "1px 12px 30px",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7373.900471471434!2d88.3022475!3d22.4685043!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a027bb60f53599f%3A0xc5b87525b4c0338c!2sClassified%20Property!5e0!3m2!1sen!2sin!4v1749581376643!5m2!1sen!2sin"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Google Maps Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacts;