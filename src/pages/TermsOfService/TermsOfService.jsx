import React from 'react';
import './TermsOfService.css';

const TermsOfService = () => {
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
                <span>Terms of Service</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Terms of Service Content */}
      <section className="container my-5">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-xl-8">
            <div className="terms-of-service-content">
              <h2 className="text-center mb-4">Terms of Service</h2>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">1. Entire Agreement</h2>
                  <p className="text-muted">
                    This Agreement constitutes the entire agreement between you and Classified Property with respect to your access to and/or use of this website. The real estate projects (“Projects”) are being marketed by Classified Property on somanirealtors.com and related subdomains, and Classified Property has been engaged as a channel partner for the Projects by the developer. Further:
                  </p>
                  <p className="text-muted">
                    All information (including standards of service, developer affiliations, or types and kinds of services) in relation to the Projects, whether written, visual representation, or oral, as made available on this site, is provided, described, and supplied by the developer, and Classified Property has no role in it. The pictures/photos/visuals/videos shown here include the developer’s impression of the property being displayed and have been provided by the developers. The actual properties may vary from, and may be inconsistent with, such representations. Further pictures/photos/representations of furniture and fixtures, surroundings, roads, etc., are merely illustrative and shall not be construed to be available with the listed properties or as part of the offerings. Any information or project detail can change at any time at the Developer's sole discretion without prior intimation. Before deciding to purchase or taking any other action, you are requested to exercise due caution and to independently validate and verify all information and to go through the terms and conditions as included in the documents.
                  </p>
                  <p className="text-muted">
                    You also acknowledge that by merely making such information available on this website, Classified Property is not involved in any ‘unfair trade practice’, as defined under but not limited to the West Bengal Housing Industry Regulation Act, 2017 (“Act”) or any other law or act prevalent at present and in the future for the real estate industry affecting the location of the property involved, if such information turns out to be inaccurate, incomplete, or false. The developer/the Project may be required to register with the concerned authority under the Act and to otherwise comply with the Act. The display of information on this website with respect to such a developer or Project does not guarantee that the developer/Project has registered under the Act or is compliant with the same, and there is a possibility that the authorities may deny the registration or revoke the registration if the same has been granted or take any other action for non-compliance.
                  </p>
                  <p className="text-muted">
                    We may contact you to solicit feedback on your experience and to provide any additional information that you would be eligible for, either as a customer or as a visitor. Classified Property (or any person having any ownership or other interest in either of them and their respective directors, employees, agents, and other representatives) ("Classified Property" Parties) shall not be responsible or liable to you or any other person (a) for any error, falsity, or inaccuracy in the information provided herein or for any omission of information; (b) for any action taken, cost/expenses/losses incurred, by you or any other person, based on the information given on the portal; (c) for any act or omission of the developers or any default or failure or breach on their part, including with respect to delivery of any services or amenities advertised and any delay in delivery or completion of the property; or (d) the registration of the developers/project/property being revoked or denied or any action being taken towards the same.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">2. Privacy Policy</h2>
                  <p className="text-muted">
                    Your privacy is very important to us, which is why we've created a separate Privacy Policy to explain in detail how we collect, manage, process, secure, and store your private information. Our Privacy Policy is included under the scope of this User Agreement. To read our Privacy Policy in its entirety, click{' '}
                    <a href="/privacy-policy" className="text-primary">here</a>.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">3. Personal Identification Information</h2>
                  <p className="text-muted">
                    We may collect personal identification information from Users in a variety of ways, including, but not limited to, when Users visit our site, subscribe to the newsletter, fill out a form, and in connection with other activities, services, features, or resources we make available on our Site. Users may be asked for, as appropriate, name, email address, mailing address, phone number, real estate requirement, preferred location, budget, etc. Users may, however, visit our Site anonymously. Users can always refuse to supply personal identification information, except that it may prevent them from engaging in certain Site-related activities.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">4. Non-Personal Identification Information</h2>
                  <p className="text-muted">
                    We may collect non-personal identification information about Users whenever they interact on our website and its related webpages. Non-personal identification information may include the browser name, the type of computer, and technical information about Users' means of connection to our website, such as the operating system and the Internet service providers utilized and other similar information.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">5. Communications and Consent</h2>
                  <p className="text-muted">
                    By providing your contact information to us or our affiliates, including but not limited to 99 Acres, MagicBricks, Housing.com, Makaan, Meta, Google, somanirealtors.com, calling any of our company contact numbers, or sharing contact details at any of our project sites, you expressly consent to receive communications from Classified Property and its partners via email, phone calls, SMS, and messaging services such as WhatsApp, etc. These communications may include, but are not limited to, service-related information, promotional offers, and updates about properties and services.
                  </p>
                  <p className="text-muted">
                    You understand that by agreeing to these Terms of Service, you are consenting to be contacted via email, phone calls, SMS, and messaging services at the phone number or email ID you provided. If you wish to opt-out of receiving such communications via WhatsApp, you may do so at any time by following the instructions provided in the message or by contacting us directly.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">6. Web Browser Cookies</h2>
                  <p className="text-muted">
                    Our Site may use "cookies" to enhance User experience. Users' web browsers place cookies on their hard drive for record-keeping purposes and sometimes to track information about them. Users may choose to set their web browser to refuse cookies or to alert Users when cookies are being sent. If they do so, note that some parts of the Site may not function properly. This is a standard operating procedure that is used across the internet.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">7. How We Use Collected Information</h2>
                  <p className="text-muted">Classified Property may collect and use Users’ personal information for the following purposes:</p>
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                      <strong>To improve customer service:</strong> Information provided by Users helps us respond to customer service requests and support needs more efficiently.
                    </li>
                    <li className="list-group-item">
                      <strong>To personalize User experience:</strong> We may use information in the aggregate to understand how our Users as a group use the services and resources provided on our Site.
                    </li>
                    <li className="list-group-item">
                      <strong>To improve our Site:</strong> We may use feedback provided by the User/s to improve our products and services.
                    </li>
                    <li className="list-group-item">
                      <strong>To run a promotion, contest, survey, or other Site feature:</strong> We may use information to send Users information they agreed to receive about topics of interest to them.
                    </li>
                    <li className="list-group-item">
                      <strong>To send periodic emails:</strong> We may use the email address to respond to inquiries, questions, and/or other requests of Users. If Users decide to opt to be part of our mailing list, then they will receive emails about company news, updates, related product or service information, etc. If at any time the Users would like to unsubscribe from receiving future emails, they may do so by contacting us via our website.
                    </li>
                  </ul>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">8. How We Protect User’s Information</h2>
                  <p className="text-muted">
                    We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of Users’ personal information and data stored on our Site. As with data security, there are limits to its effectiveness, and we indemnify ourselves in the event of an attack that is difficult to defend against. We also will do our best to retrieve any data that is lost as per available resources.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">9. Sharing Personal Information of Users</h2>
                  <p className="text-muted">
                    We do not sell, trade, or rent Users’ personal identification information to third parties.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">10. Changes to This Privacy Policy</h2>
                  <p className="text-muted">
                    Classified Property shall update this privacy policy at its sole discretion. Users are advised to check this page for any changes in the privacy policy and to stay informed about how the personal information of the Users is protected by us. The Users hereby acknowledge and agree that it is their responsibility to review this privacy policy periodically and become aware of modifications.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">11. Your Acceptance of These Terms</h2>
                  <p className="text-muted">
                    By using this Site, the Users signify their acceptance of this policy as may be modified from time to time. The Users are advised not to access this site if they do not agree to our privacy policy. The above-mentioned privacy policy shall also be applicable for the information and data collected by all our employees during the course of interaction with the user.
                  </p>
                </div>
              </div>

              <div className="card shadow-sm mb-4">
                <div className="card-body">
                  <h2 className="h4 mb-3">12. Contacting Us</h2>
                  <p className="text-muted">If you have any questions about this Terms of Service, the practices of this site, or your dealings with this site, please contact us at:</p>
                  <address className="text-muted">
                    60, Jaigirghat Road, Khudiram Sarani, Thakurpukur, Kolkata, West Bengal 700063<br />
                    E-mail: <a href="mailto:contact@classifyproperty.com" className="text-primary">contact@classifyproperty.com</a><br />
                    Phone: <a href="tel:+916289933153" className="text-primary">+91 6289933153</a>
                  </address>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TermsOfService;