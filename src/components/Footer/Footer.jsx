import React from 'react';
import '@/css/style.css';

const Footer = () => {
  return (
    <footer
      className="footer text-white pt-5 pb-3"
      style={{ backgroundImage: "url('/assets/images/footer-bg.jpg')" }}
    >
      <div className="container">
        <div className="row">
          <div className="col-md-3 mb-4 mb-md-0 d-flex flex-column align-items-center justify-content-center text-center">
            <img src="/assets/logo file/logo crop.png" alt="99acres logo" className="mb-3 footer_logo" />
            {/* <p>WBRERA/RA/KOL/2023/000001</p> */}
            {/* <a
              href="http://rera.wb.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-decoration-none"
            >
              http://rera.wb.gov.in
            </a> */}
          </div>


          <div className="col-md-3 mb-4 mb-md-0">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Projects List</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Life At Classified</a></li>
              <li><a href="#">Blogs</a></li>
            </ul>
          </div>

          <div className="col-md-2 mb-4 mb-md-0">
            <h5>Services</h5>
            <ul className="list-unstyled">
              <li><a href="#">Residential</a></li>
              <li><a href="#">Commercial</a></li>
              <li><a href="#">Land</a></li>
              <li><a href="#">Investment</a></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h5>Contact</h5>
            <p><i className="fa fa-phone me-2"></i> +91 6289933153</p>
            <p><i className="fa fa-envelope me-2"></i> contact@classifyproperty.com</p>
            <p><i className="fa fa-map-marker-alt me-2"></i> 60, Jaigirghat Road, Khudiram Sarani, Thakurpukur, Kolkata, West Bengal 700063</p>
            <div className="social-icons d-flex gap-3 mt-3">
              <a href="#"><i className="fab fa-facebook-f text-white"></i></a>
              <a href="#"><i className="fab fa-instagram text-white"></i></a>
              <a href="#"><i className="fab fa-x-twitter text-white"></i></a>
              <a href="#"><i className="fab fa-linkedin-in text-white"></i></a>
              <a href="#"><i className="fab fa-youtube text-white"></i></a>
            </div>
            <div style={{marginTop:"35px"}}>
            <a
              href="http://rera.wb.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white text-decoration-none"
              
            >
              http://rera.wb.gov.in
            </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom mt-4 text-center">
          <p>
            ©Classified Property - {new Date().getFullYear()}. All Rights Reserved |
            <a href="/privacy-policy">Privacy Policy</a> |
            <a href="/terms_of_service" className="text-white">Terms of Service</a>
          </p>


          <a href="https://techthetaitsolution.com/" target='_blank' className="text-white">Made by Techtheta It Solution</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
