import React, { useEffect, useState } from 'react';
import './Modal.css';
import { fetchModalData } from '../../api/ExtraApi';

const SiteVisitModal = ({ isOpen, onClose, slug = "sitevisit" }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    msg: '',
  });

  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleConsentChange = (e) => {
    const isChecked = e.target.checked;
    setConsent(isChecked);
    setConsentError(isChecked ? '' : 'You must agree to the terms');
  };

  const validateForm = () => {
    if (!consent) {
      setConsentError('You must agree to the terms');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetchModalData(slug, formData);
      console.log("Site visit request submitted successfully:", res);
      
      setFormData({
        name: '',
        email: '',
        phone: '',
        msg: ''
      });
      setConsent(false);
      
      onClose();
      alert("Thank you! Your site visit request has been submitted successfully.");
    } catch (err) {
      console.error("Site visit submission error:", err);
      alert("Failed to submit site visit request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h5 className="modal-title">Classified Property</h5>
          <button className="close-button" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          <div className="modal-grid">
            <div className="modal-image-container">
              <img
                src="/assets/images/ClassifiedModal.jpg"
                alt="Property Site Visit"
                className="modal-image"
              />
            </div>

            <div className="modal-form-container">
              <div className="form-header">
                60, Jaigirghat Road, Khudiram Sarani, Thakurpukur, Kolkata, West Bengal 700063
              </div>
              <form className="enquiry-form" onSubmit={handleSubmit}>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Enter Name" 
                  className="form-input"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Enter Email" 
                  className="form-input"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <div className="phone-input-group">
                  <div className="country-code">+91 🇮🇳</div>
                  <input 
                    type="tel" 
                    name="phone"
                    placeholder="Enter Phone" 
                    className="form-input phone-input"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>
                <textarea 
                  placeholder="Enter Preferred Date/Time and Any Special Requests" 
                  rows="3" 
                  name="msg"
                  className="form-textarea"
                  value={formData.msg}
                  onChange={handleChange}
                ></textarea>
                <div className="consent-checkbox">
                  <input 
                    type="checkbox" 
                    id="consent" 
                    checked={consent}
                    onChange={handleConsentChange}
                  />
                  <label htmlFor="consent">
                    Authorize company representatives to contact me about site visit arrangements.
                  </label>
                  {consentError && <div className="error-message">{consentError}</div>}
                </div>
                <button 
                  type="submit" 
                  className="submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'REQUEST SITE VISIT'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SiteVisitModal;