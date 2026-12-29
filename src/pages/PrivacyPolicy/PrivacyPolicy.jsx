import React from 'react';
import './PrivacyPolicy.css';

const PrivacyPolicy = () => {
  return (
    <>
      {/* Banner Section */}
      <section className="position-relative">
        <div className="main_banner inner_banner">
          <figure>
            <img
              src="/assets/images/banner-01.jpg"
              alt="Loan Assistance Banner"
            />
          </figure>
          <div className="inner_banner_text">
            <ul>
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <span>Privacy Policy</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Privacy Policy Content */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-8">
            <div className="privacy-policy-content">
              <h2 className="text-center mb-4">Privacy Policy</h2>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">1. Introduction</h2>
                  <p className="text-muted">
                    Classified Property ("we", "our", "us") values your privacy and is committed to protecting your personal
                    information. This Privacy Policy explains how we collect, use, and protect your data when you use our
                    services.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">2. Information We Collect</h2>
                  <p className="text-muted">
                    We may collect information directly from you or from third-party platforms, including but not limited to
                    META, Google, 99 Acres, Somani Realtors, MagicBricks, Housing.com, and similar sources. This includes:
                  </p>
                  <ul className="list-group list-group-flush mt-2">
                    <li className="list-group-item">
                      <strong>Personal Information:</strong> Name, email, phone number, and property preferences.
                    </li>
                    <li className="list-group-item">
                      <strong>Usage Data:</strong> IP address, browser type, and pages visited.
                    </li>
                    <li className="list-group-item">
                      <strong>Communication Data:</strong> Messages and preferences related to SMS, WhatsApp, RCS, and other
                      platforms.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">3. How We Use Your Information</h2>
                  <p className="text-muted"><strong>We use your information to:</strong></p>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">Provide property-related services and updates.</li>
                    <li className="list-group-item">Improve website performance and user experience.</li>
                    <li className="list-group-item">Send promotional messages with your consent.</li>
                    <li className="list-group-item">Use for targeted advertising through platforms like Google Ads and Meta.</li>
                  </ul>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">4. Sharing and Disclosure</h2>
                  <p className="text-muted">
                    We <strong>do not sell or share</strong> your personal data with third parties for marketing purposes.
                    However, we may use collected data (in an anonymized or aggregated form) for targeted advertising on
                    platforms like Google Ads and Meta.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">5. Consent and Opt-Out</h2>
                  <p className="text-muted">
                    By providing your details, you consent to receive communications from us via SMS, WhatsApp, RCS, and other
                    platforms. You can withdraw consent anytime by contacting us or using the opt-out link in messages.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">6. Data Protection</h2>
                  <p className="text-muted">
                    We implement security measures to protect your information from unauthorized access, alteration, and misuse.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">7. Cookies and Tracking</h2>
                  <p className="text-muted">
                    We use cookies to improve your browsing experience and gather usage data. You can control cookie settings
                    through your browser.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">8. Changes to This Policy</h2>
                  <p className="text-muted">
                    We may update this policy periodically. Changes will be posted on this page with the updated effective
                    date.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">9. Contact Us</h2>
                  <p className="text-muted">If you have questions or concerns about this Privacy Policy, contact us at:</p>
                  <p className="mb-0">
                    <a href="mailto:contact@classifyproperty.com" className="text-primary">contact@classifyproperty.com</a>
                    {' '}
                    <span className="text-muted"><strong>OR</strong></span>
                    {' '}
                    <a href="tel:+916289933153" className="text-primary">+91 6289933153</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;