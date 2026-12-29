import React, { useState } from "react";
import { Link } from "react-router-dom";
import AutoScrollLogoSlider from "../../components/logo-slider/AutoScrollLogoSlider";
import EMICalculator from "./components/EMICalculator";
import "./loan.css";
import { fetchLoanForm, fetchModalData } from "../../api/ExtraApi";

const LoanAssistance = () => {
  const [activeTab, setActiveTab] = useState("emi");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    agree: false,
    loanAmount: "",
    tenure: "",
    age: "",
    propertyCity: "",
    propertyIdentified: "",
    propertyCost: "",
    occupation: "",
    income: "",
    emi: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [formStatus, setFormStatus] = useState({ message: "", type: "" });

  const partnerLogos = [
    { image: "/assets/images/logo-slider-01.webp", alt: "Partner 1" },
    { image: "/assets/images/logo-slider-01.webp", alt: "Partner 2" },
    { image: "/assets/images/logo-slider-01.webp", alt: "Partner 3" },
    { image: "/assets/images/logo-slider-01.webp", alt: "Partner 4" },
  ];

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    setFormErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return email ? emailRegex.test(email) : true; // Email is optional
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    let errors = { ...formErrors };

    if (name === "name" && !value) {
      errors.name = "Please enter your name.";
    } else if (name === "phone" && !value) {
      errors.phone = "Please enter your phone number.";
    } else if (name === "phone" && value && !/^\d{10}$/.test(value)) {
      errors.phone = "Please enter a valid 10-digit phone number.";
    } else if (name === "email" && value && !validateEmail(value)) {
      errors.email = "Please enter a valid email address.";
    } else if (name === "agree" && !formData.agree) {
      errors.agree = "You must agree to the terms.";
    } else if (name === "loanAmount" && !value) {
      errors.loanAmount = "Please enter the loan amount.";
    } else if (name === "tenure" && !value) {
      errors.tenure = "Please enter the tenure.";
    } else if (name === "age" && !value) {
      errors.age = "Please enter your age.";
    } else if (name === "propertyCity" && !value) {
      errors.propertyCity = "Please enter the property city.";
    } else if (name === "propertyIdentified" && !value) {
      errors.propertyIdentified = "Please select if property is identified.";
    } else if (name === "propertyCost" && !value) {
      errors.propertyCost = "Please enter the property cost.";
    } else if (name === "occupation" && !value) {
      errors.occupation = "Please enter your occupation.";
    } else if (name === "income" && !value) {
      errors.income = "Please enter your income.";
    } else if (name === "emi" && !value) {
      errors.emi = "Please enter your existing EMI.";
    }

    setFormErrors(errors);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ message: "", type: "" });
    setFormErrors({});

    let errors = {};
    if (!formData.name) errors.name = "Please enter your name.";
    if (!formData.phone) errors.phone = "Please enter your phone number.";
    if (formData.phone && !/^\d{10}$/.test(formData.phone)) {
      errors.phone = "Please enter a valid 10-digit phone number.";
    }
    if (formData.email && !validateEmail(formData.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!formData.agree) errors.agree = "You must agree to the terms.";
    if (!formData.loanAmount) errors.loanAmount = "Please enter the loan amount.";
    if (!formData.tenure) errors.tenure = "Please enter the tenure.";
    if (!formData.age) errors.age = "Please enter your age.";
    if (!formData.propertyCity) errors.propertyCity = "Please enter the property city.";
    if (!formData.propertyIdentified) errors.propertyIdentified = "Please select if property is identified.";
    if (!formData.propertyCost) errors.propertyCost = "Please enter the property cost.";
    if (!formData.occupation) errors.occupation = "Please enter your occupation.";
    if (!formData.income) errors.income = "Please enter your income.";
    if (!formData.emi) errors.emi = "Please enter your existing EMI.";

    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      setFormStatus({
        message: "Please fill all required fields correctly.",
        type: "error",
      });
      return;
    }

    const apiPayload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      loanAmount: formData.loanAmount,
      tenure: formData.tenure,
      age: formData.age,
      propertyCity: formData.propertyCity,
      propertyIdentified: formData.propertyIdentified,
      propertyCost: formData.propertyCost,
      occupation: formData.occupation,
      income: formData.income,
      emi: formData.emi,
    };

    try {
      const response = await fetchLoanForm(apiPayload); // Use fetchModalData
      setFormStatus({
        message: "Enquiry submitted successfully!",
        type: "success",
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        agree: false,
        loanAmount: "",
        tenure: "",
        age: "",
        propertyCity: "",
        propertyIdentified: "",
        propertyCost: "",
        occupation: "",
        income: "",
        emi: "",
      });
      setFormErrors({});
    } catch (error) {
      console.error("API Error:", error);
      setFormStatus({
        message: `Failed to submit enquiry: ${error.message || "Please try again."}`,
        type: "error",
      });
    }
  };

  const formFields = [
    { label: "Loan Amount *", name: "loanAmount", type: "text", required: true },
    { label: "Tenure *", name: "tenure", type: "text", required: true },
    { label: "Age *", name: "age", type: "text", required: true },
    { label: "Property City *", name: "propertyCity", type: "text", required: true },
    {
      label: "Property Identified *",
      name: "propertyIdentified",
      type: "select",
      required: true,
      options: [
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" },
      ],
    },
    { label: "Property Cost *", name: "propertyCost", type: "text", required: true },
    { label: "Occupation *", name: "occupation", type: "text", required: true },
    { label: "Your Income * (Monthly)", name: "income", type: "text", required: true },
    { label: "Existing EMI *", name: "emi", type: "number", required: true },
    { label: "Name as per PAN *", name: "name", type: "text", required: true },
    { label: "Your Email", name: "email", type: "email", required: false },
    { label: "Your Phone No. *", name: "phone", type: "tel", required: true },
    {
      label: (
        <>
          Agree to the{" "}
          <Link to="/privacy-policy">Privacy Policy</Link> &{" "}
          <Link to="/terms_of_service">Terms of Service</Link>
        </>
      ),
      name: "agree",
      type: "checkbox",
      required: true,
    },
  ];

  return (
    <div>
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
                <span>Loan Assistance</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
      {/* Banner Section End */}

      {/* Loan Assistance Calculator Section */}
      <section className="loan-assistance_main body_margin overflow_hidden">
        <div className="container">
          <div className="heading">
            <div className="heading_style" BorderContent="Projects">
              <span className="span_text">
                <span>Most Viewed</span>
              </span>
              <h2 className="text-uppercase">Loan Assistance</h2>
            </div>
            <p className="max_w_p">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis
              blanditiis ea dolore mollitia, facere, dignissimos, ab et nemo
              incidunt rem ratione officia magni officiis illum hic velit enim
              illo aliquid?
            </p>
          </div>
          <EMICalculator />
        </div>
      </section>

      {/* Loan Promo Section */}
      <section className="loan-promo body_padding overflow_hidden">
        <div className="container">
          <div className="heading">
            <div className="heading_style" BorderContent="Projects">
              <span className="span_text">
                <span>Most Viewed</span>
              </span>
              <h2 className="text-uppercase">
                Top Deals & Easy Loans with Classified property
              </h2>
            </div>
            <p className="max_w_p">
              Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis
              blanditiis ea dolore mollitia, facere, dignissimos, ab et nemo
              incidunt rem ratione officia magni officiis illum hic velit enim
              illo aliquid?
            </p>
          </div>
          <div className="row mt-5">
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <lord-icon
                    src="https://cdn.lordicon.com/wloilxuq.json"
                    trigger="hover"
                    colors="primary:#4a6bff,secondary:#2a3f9d"
                    style={{ width: "80px", height: "80px" }}
                  ></lord-icon>
                </div>
                <h3>Best Property Loan Solutions</h3>
                <p>
                  Classified property provides 100% complimentary assistance for
                  loans to all its customers with complete transparency.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <lord-icon
                    src="https://cdn.lordicon.com/sbiheqdr.json"
                    trigger="hover"
                    colors="primary:#4a6bff,secondary:#2a3f9d"
                    style={{ width: "80px", height: "80px" }}
                  ></lord-icon>
                </div>
                <h3>No Hidden Charges</h3>
                <p>
                  Classified property provides 100% complimentary assistance for
                  loans to all its customers with complete transparency.
                </p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="feature-card">
                <div className="icon-wrapper">
                  <lord-icon
                    src="https://cdn.lordicon.com/iiixgoqp.json"
                    trigger="hover"
                    colors="primary:#4a6bff,secondary:#2a3f9d"
                    style={{ width: "80px", height: "80px" }}
                  ></lord-icon>
                </div>
                <h3>Quick Approval</h3>
                <p>
                  Our streamlined processes ensure faster loan approvals
                  compared to standard market timelines.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Loan Partners Section */}
      <div className="container">
        <AutoScrollLogoSlider
          title="Projects"
          subtitle="Most Viewed"
          description="We collaborate with industry leaders to bring you the best service."
          logos={partnerLogos}
          borderContent="Partners"
          className="loan-partners"
        />
      </div>

      {/* Get Started Section */}
      <section className="get-started loan_form body_margin overflow_hidden">
        <div className="container">
          <div className="cta-content">
            <h2>Get Started Today!</h2>
            <p>
              Contact us right away to schedule your{" "}
              <strong>Complimentary Loan Consultation.</strong>
            </p>

            <div className="loan_enquiry-form">
              <h3>ENQUIRE NOW</h3>
              {formStatus.message && (
                <div className={`form-message ${formStatus.type}`}>
                  {formStatus.message}
                </div>
              )}
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  {formFields.map((field, index) => (
                    <div
                      key={index}
                      className={`form-group ${
                        field.type === "checkbox" ? "checkbox-group" : ""
                      }`}
                    >
                      {field.type === "checkbox" ? (
                        <>
                          <input
                            type="checkbox"
                            id={field.name}
                            name={field.name}
                            checked={formData[field.name]}
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            required={field.required}
                          />
                          <label htmlFor={field.name}>{field.label}</label>
                          {formErrors[field.name] && (
                            <span className="error-text">{formErrors[field.name]}</span>
                          )}
                        </>
                      ) : field.type === "select" ? (
                        <>
                          <label htmlFor={field.name}>{field.label}</label>
                          <select
                            id={field.name}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            required={field.required}
                          >
                            <option value="">Select an option</option>
                            {field.options.map((option, idx) => (
                              <option key={idx} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                          {formErrors[field.name] && (
                            <span className="error-text">{formErrors[field.name]}</span>
                          )}
                        </>
                      ) : (
                        <>
                          <label htmlFor={field.name}>{field.label}</label>
                          <input
                            type={field.type}
                            id={field.name}
                            name={field.name}
                            value={formData[field.name]}
                            onChange={handleInputChange}
                            onBlur={handleBlur}
                            required={field.required}
                          />
                          {formErrors[field.name] && (
                            <span className="error-text">{formErrors[field.name]}</span>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                  <button type="submit" className="submit-btn">
                    Submit
                    <lord-icon
                      src="https://cdn.lordicon.com/zmkotitn.json"
                      trigger="hover"
                      colors="primary:#808080"
                      style={{ width: "20px", height: "20px" }}
                    ></lord-icon>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LoanAssistance;