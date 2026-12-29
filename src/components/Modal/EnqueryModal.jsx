import React, { useEffect, useState } from 'react';
import './Modal.css';
import { fetchModalData } from '../../api/ExtraApi';

const EnquiryModal = ({ isOpen, onClose, slug = "enquiry" }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requiredment: '',
    msg: ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [consent, setConsent] = useState(false);
  const [consentError, setConsentError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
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

    if (value.trim() !== '') {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    if (!value) {
      setFormErrors(prev => ({
        ...prev,
        [name]: 'This field is required'
      }));
    }
  };

  const handleConsentChange = (e) => {
    const isChecked = e.target.checked;
    setConsent(isChecked);
    setConsentError(isChecked ? '' : 'You must agree to the terms');
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name) errors.name = 'Name is required';
    if (!formData.email) errors.email = 'Email is required';
    if (!formData.phone) errors.phone = 'Phone is required';
    if (!formData.requiredment) errors.requiredment = 'Please select a requirement';

    if (!consent) setConsentError('You must agree to the terms');

    setFormErrors(errors);
    return Object.keys(errors).length === 0 && consent;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await fetchModalData(slug, formData);
      console.log("Enquiry submitted successfully:", res);

      setFormData({
        name: '',
        email: '',
        phone: '',
        requiredment: '',
        msg: ''
      });
      setConsent(false);
      onClose();
      alert("Thank you! Your enquiry has been submitted successfully.");
    } catch (err) {
      console.error("Enquiry submission error:", err);
      alert("Failed to submit enquiry. Please try again.");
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
                alt="Property Enquiry"
                className="modal-image"
              />
            </div>

            <div className="modal-form-container">
              <div className="form-header">
                60, Jaigirghat Road, Khudiram Sarani, Thakurpukur, Kolkata, West Bengal 700063
              </div>
              <form className="enquiry-form" onSubmit={handleSubmit}>
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {formErrors.name && <div className="error-message">{formErrors.name}</div>}
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                  {formErrors.email && <div className="error-message">{formErrors.email}</div>}
                </div>

                <div className="phone-input-group">
                  <div className="country-code">+91 🇮🇳</div>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="Enter Phone"
                    className="form-input phone-input"
                    value={formData.phone}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  />
                </div>
                {formErrors.phone && <div className="error-message">{formErrors.phone}</div>}

                <div>
                  <select
                    id="requiredment"
                    name="requiredment"
                    className="form-input"
                    value={formData.requiredment}
                    onChange={handleChange}
                    onBlur={handleBlur}
                  >
                    <option value="">Select Requirement</option>
                    <option value="2bhk">2 BHK Luxury Apt</option>
                    <option value="3bhk">3 BHK Luxury Apt</option>
                    <option value="4bhk">4 BHK Luxury Apt</option>
                    <option value="duplex">Duplex/Double Decker Apt</option>
                    <option value="villa">Villa/Bungalows</option>
                    <option value="land">Land/Plot</option>
                  </select>
                  {formErrors.requiredment && (
                    <div className="error-message">{formErrors.requiredment}</div>
                  )}
                </div>

                <textarea
                  placeholder="Enter Message"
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
                    Authorize company representatives to contact me about products and offers.
                  </label>
                </div>
                {consentError && <div className="error-message">{consentError}</div>}

                <button
                  type="submit"
                  className="submit-button"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'SUBMIT'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnquiryModal;
