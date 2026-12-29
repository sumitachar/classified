import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import "./App.css";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import Home from "./pages/Home/Home";
import FilteredProperties from "./pages/FilteredPage/FilteredProperties";
import { UserProvider } from "./context/userContext";
import About from "./pages/About/About";
import Contacts from "./pages/Contacts/Cantacts";
import LoanAssistance from "./pages/Loan-assistance/LoanAssistance";
import EventGallery from "./pages/Event/Event";
import Careers from "./pages/Careers/Carrers";
import Blog from "./pages/Blog/Blog";
import PropertyDetails from "./pages/PropertyDetails/PropertyDetails";
import BloggDetails from "./pages/Blog/components/BloggDetails";
import { useEffect } from "react";
import SocialMediaButton from "./components/SocialMediaButton";
import FixedPhoneNumber from "./components/FixedPhoneNumber"; 
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy";
import TermsOfService from "./pages/TermsOfService/TermsOfService";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <UserProvider>
        <Header />
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/loan-assistance" element={<LoanAssistance />} />
          <Route path="/event" element={<EventGallery />} />
          <Route path="/search" element={<FilteredProperties />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms_of_service" element={<TermsOfService />} />
          <Route path="/blog/:id" element={<BloggDetails />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
        </Routes>
        <Footer />
        <SocialMediaButton />
        <FixedPhoneNumber /> 
      </UserProvider>
    </Router>
  );
}

export default App;
