import React, { useState, useEffect } from "react";
import { useLocation, Link } from "react-router-dom";
import "@/css/style.css";
import "./header.css";
import SiteVisitModal from "../Modal/SiteVisitModal";
import { BASE_URL } from "../../utils/constants";

const Header = () => {
  const [showModal, setShowModal] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth < 992);
  const [activeSearchTab, setActiveSearchTab] = useState(null);

  const location = useLocation();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth < 992);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/search") {
      setActiveSearchTab(null);
    }
  }, [location.pathname]);

  const isActive = (path, tabName = null) => {
    if (path === "/search") {
      return location.pathname === "/search" && activeSearchTab === tabName;
    }
    return location.pathname === path;
  };

  return (
    <>
      <header className={`main_header ${isSticky ? "fixed" : ""}`}>
        <nav
          className="navbar navbar-expand-lg main_nav clasifiednavbar"
          style={{ height: "80px" }}
        >
          <div className="container d-flex justify-content-between align-items-center h-100 w-100">
            <Link
              to="/"
              className="navbar-brand d-flex align-items-center h-100"
              style={{ padding: 0, margin: 0 }}
            >
              <img
                src="/assets/logo file/logo without text.png"
                alt="classified_logo"
                className="h-100"
                style={{
                  objectFit: "contain",
                  display: "block",
                }}
              />
              <h3 className="classified-heading">
                {"Classified Property".split("").map((char, index) => (
                  <span key={index}>{char}</span>
                ))}
              </h3>
            </Link>

            <div className="main_nav_list_wrapper d-none d-lg-flex flex-grow-1">
              <div className="main_nav_list">
                <ul className="navbar-nav d-flex flex-row gap-3 mb-0">
                  <li className={`nav-item ${isActive("/") ? "active" : ""}`}>
                    <Link to="/" className="nav-link py-1">Home</Link>
                  </li>
                  <li className={`nav-item ${isActive("/about") ? "active" : ""}`}>
                    <Link to="/about" className="nav-link py-1">About Us</Link>
                  </li>
                  <li>
                    <Link
                      to={`${BASE_URL}postproperty`}
                      target="_blank"
                      className="style__postContainer"
                    >
                      <div className="style__post">Post property</div>
                      <div className="fre__outerwrap">
                        FREE<div className="fre__innerwrap"></div>
                      </div>
                    </Link>
                  </li>
                  <li className={`nav-item ${isActive("/contacts") ? "active" : ""}`}>
                    <Link to="/contacts" className="nav-link py-1">Contact Us</Link>
                  </li>
                  <li className={`nav-item ${isActive("/search", "offers") ? "active" : ""}`}>
                    <Link
                      to="/search"
                      className="nav-link py-1"
                      onClick={() => setActiveSearchTab("offers")}
                    >
                      <i className="bx bxs-gift me-2"></i>Offers
                    </Link>
                  </li>
                  <li className="SiteVisit" onClick={() => setShowModal(true)}>
                    <span>BOOK A SITE VISIT</span>
                  </li>
                </ul>
              </div>
            </div>

            <button
              className="nav-link text-white py-1 bg-transparent border-0"
              onClick={toggleMenu}
            >
              <div id="menu-icon" className="bx bx-menu fs-4 mt-1"></div>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Sidebar */}
      <div className={`sidebar-menu ${isMenuOpen ? "open" : ""}`} id="menu">
        <button className="close-btn" onClick={toggleMenu}>
          <i className="fas fa-times"></i>
        </button>
        <div className="menu-content">
          <ul className="menu-list">
            {isSmallScreen && (
              <>
                <li className="SiteVisit" onClick={() => {
                  setShowModal(true);
                  toggleMenu();
                }}>
                  BOOK A SITE VISIT <i className="fas fa-arrow-up-right-from-square"></i>
                </li>
                <li className={isActive("/") ? "active" : ""}>
                  <Link to="/" onClick={toggleMenu}>
                    HOME <i className="fas fa-arrow-up-right-from-square"></i>
                  </Link>
                </li>
                <li className={isActive("/about") ? "active" : ""}>
                  <Link to="/about" onClick={toggleMenu}>
                    ABOUT US <i className="fas fa-arrow-up-right-from-square"></i>
                  </Link>
                </li>
                <li className={isActive("/contacts") ? "active" : ""}>
                  <Link to="/contacts" onClick={toggleMenu}>
                    CONTACT US <i className="fas fa-arrow-up-right-from-square"></i>
                  </Link>
                </li>
                <li className={isActive("/search", "offers") ? "active" : ""}>
                  <Link to="/search" onClick={() => {
                    setActiveSearchTab("offers");
                    toggleMenu();
                  }}>
                    OFFERS <i className="fas fa-arrow-up-right-from-square"></i>
                  </Link>
                </li>
              </>
            )}

            <li className={isActive("/search", "projects") ? "active" : ""}>
              <Link to="/search" onClick={() => {
                setActiveSearchTab("projects");
                toggleMenu();
              }}>
                PROJECTS LIST <i className="fas fa-arrow-up-right-from-square"></i>
              </Link>
            </li>
            <li className={isActive("/careers") ? "active" : ""}>
              <Link to="/careers" onClick={toggleMenu}>
                CAREERS <i className="fas fa-arrow-up-right-from-square"></i>
              </Link>
            </li>
            <li className={isActive("/blog") ? "active" : ""}>
              <Link to="/blog" onClick={toggleMenu}>
                BLOG <i className="fas fa-arrow-up-right-from-square"></i>
              </Link>
            </li>
            <li className={isActive("/event") ? "active" : ""}>
              <Link to="/event" onClick={toggleMenu}>
                EVENTS <i className="fas fa-arrow-up-right-from-square"></i>
              </Link>
            </li>
            <li className={isActive("/loan-assistance") ? "active" : ""}>
              <Link to="/loan-assistance" onClick={toggleMenu}>
                LOAN ASSISTANCE <i className="fas fa-arrow-up-right-from-square"></i>
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <SiteVisitModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};

export default Header;