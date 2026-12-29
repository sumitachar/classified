import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { fetchCareerCompany } from "../../api/ExtraApi";

const Careers = () => {
  const [selectedPosition, setSelectedPosition] = useState("");
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeName, setResumeName] = useState("Choose file");
  const [formStatus, setFormStatus] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [formErrors, setFormErrors] = useState({});

  const jobPositions = [
    "Real Estate Agent",
    "Property Manager",
    "Leasing Consultant",
    "Real Estate Analyst",
    "Marketing Coordinator",
    "Sales Manager",
    "Interior Designer",
    "Project Manager",
    "Customer Service Representative",
    "Finance and Accounts Specialist",
  ];

  const validateField = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.length > 255) return "Name must be less than 255 characters";
        return "";
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
          return "Invalid email format";
        if (value.length > 255) return "Email must be less than 255 characters";
        return "";
      case "phone":
        if (!value.trim()) return "Phone number is required";
        const cleanedPhone = value.replace(/\D/g, "");
        if (!/^[\d]{10,20}$/.test(cleanedPhone))
          return "Phone number must be 10-20 digits";
        if (value.length > 20)
          return "Phone number must be less than 20 characters";
        return "";
      case "position":
        if (!value) return "Position is required";
        if (value.length > 255)
          return "Position must be less than 255 characters";
        return "";
      default:
        return "";
    }
  };

  const validateForm = () => {
    const errors = {};
    ["name", "email", "phone"].forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) errors[key] = error; // Only set non-empty errors
    });
    const positionError = validateField("position", selectedPosition);
    if (positionError) errors.position = positionError; // Only set non-empty position error
    console.log("setFormErrors", errors);
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePositionChange = (e) => {
    setSelectedPosition(e.target.value);
    setFormErrors((prev) => ({
      ...prev,
      position: validateField("position", e.target.value),
    }));
  };

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (!file) {
      setResumeFile(null);
      setResumeName("Choose file");
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    const maxSize = 5 * 1024 * 1024; // 5MB

    if (!allowedTypes.includes(file.type)) {
      toast.error("Only PDF, DOC, or DOCX files are allowed.", {
        position: "top-right",
        autoClose: 3000,
      });
      setResumeFile(null);
      setResumeName("Choose file");
      e.target.value = "";
      return;
    }

    if (file.size > maxSize) {
      toast.error("File size must be less than 5MB.", {
        position: "top-right",
        autoClose: 3000,
      });
      setResumeFile(null);
      setResumeName("Choose file");
      e.target.value = "";
      return;
    }

    setResumeFile(file);
    setResumeName(file.name);
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
    setFormErrors((prev) => ({ ...prev, [id]: validateField(id, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("Form Data:", formData, "Position:", selectedPosition);
    if (!validateForm()) {
      const errorMessages = Object.values(formErrors)
        .filter((err) => err)
        .join(", ");
      toast.error(
        `Please correct the errors: ${errorMessages || "Invalid form data"}`,
        { position: "top-right", autoClose: 5000 }
      );
      setFormStatus("error");
      return;
    }

    setFormStatus("submitting");
    const form = new FormData();
    form.append("position", selectedPosition);
    form.append("name", formData.name);
    form.append("email", formData.email);
    form.append("phone", formData.phone);
    form.append("msg", formData.message);
    if (resumeFile) {
      form.append("resume", resumeFile);
    }

    try {
      await fetchCareerCompany(form);
      toast.success("🎉 Application submitted successfully!", {
        position: "top-right",
        autoClose: 3000,
      });
      setFormStatus("success");
      setFormData({ name: "", email: "", phone: "", message: "" });
      setSelectedPosition("");
      setResumeFile(null);
      setResumeName("Choose file");
      document.getElementById("resume").value = "";
      setFormErrors({});
    } catch (error) {
      console.error("Error submitting:", error);
      toast.error("❌ Submission failed. Please try again.", {
        position: "top-right",
        autoClose: 3000,
      });
      setFormStatus("error");
    }
  };

  return (
    <div>
      <ToastContainer />
      {/* Banner Section */}
      <section className="position-relative">
        <div className="main_banner inner_banner">
          <figure>
            <img src="assets/images/banner-01.jpg" alt="Career Banner" />
          </figure>
          <div className="inner_banner_text">
            <ul>
              <li>
                <span>Careers</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="careers-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Build Your Career With Us</h1>
            <p className="text-white">
              Join our team of passionate professionals and grow with India's
              leading real estate company
            </p>
          </div>
          <div className="hero-image">
            <lord-icon
              src="https://cdn.lordicon.com/wxnxiano.json"
              trigger="loop"
              colors="primary:#ffffff,secondary:#ffffff"
              style={{ width: "250px", height: "250px" }}
            ></lord-icon>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Why Join Us Section */}
        <section className="why-join-us">
          <h2>Why Join Classified Property?</h2>
          <div className="benefits-grid">
            {[
              {
                icon: "https://cdn.lordicon.com/wloilxuq.json",
                title: "Growth Opportunities",
                desc: "Structured career paths with regular skill development programs and promotions",
              },
              {
                icon: "https://cdn.lordicon.com/sbiheqdr.json",
                title: "Competitive Compensation",
                desc: "Attractive salary packages with performance bonuses and incentives",
              },
              {
                icon: "https://cdn.lordicon.com/rhvddzym.json",
                title: "Work-Life Balance",
                desc: "Flexible work arrangements and generous leave policies",
              },
              {
                icon: "https://cdn.lordicon.com/egiwmiit.json",
                title: "Team Culture",
                desc: "Collaborative and inclusive environment where your voice matters",
              },
            ].map((item, i) => (
              <div className="benefit-card" key={i}>
                <div className="icon">
                  <lord-icon
                    src={item.icon}
                    trigger="hover"
                    colors="primary:#4a6bff,secondary:#2a3f9d"
                    style={{ width: "60px", height: "60px" }}
                  ></lord-icon>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Form Section */}
        <section
          id="application-form"
          className="p-2 p-md-5 bg-light m-3 m-md-5 shadow rounded"
        >
          <h2 className="mb-4 text-center">Apply Now</h2>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="position" className="form-label">
                Position *
              </label>
              <select
                id="position"
                className="form-control"
                value={selectedPosition}
                onChange={handlePositionChange}
                required
              >
                <option value="">Select a position</option>
                {jobPositions.map((position, index) => (
                  <option key={index} value={position}>
                    {position}
                  </option>
                ))}
              </select>
              {formErrors.position && (
                <small className="text-danger">{formErrors.position}</small>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Full Name *
              </label>
              <input
                type="text"
                id="name"
                className="form-control"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleInputChange}
                required
                maxLength={255}
              />
              {formErrors.name && (
                <small className="text-danger">{formErrors.name}</small>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                className="form-control"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleInputChange}
                required
                maxLength={255}
              />
              {formErrors.email && (
                <small className="text-danger">{formErrors.email}</small>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="phone" className="form-label">
                Phone Number *
              </label>
              <input
                type="tel"
                id="phone"
                className="form-control"
                placeholder="Enter your phone number (e.g., 1234567890)"
                value={formData.phone}
                onChange={handleInputChange}
                required
                maxLength={20}
              />
              {formErrors.phone && (
                <small className="text-danger">{formErrors.phone}</small>
              )}
            </div>

            <div className="mb-3">
              <label htmlFor="resume" className="form-label">
                Upload Resume (PDF, DOC, DOCX)
              </label>
              <input
                type="file"
                id="resume"
                className="form-control"
                accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={handleResumeChange}
              />
              <small className="form-text text-muted">{resumeName}</small>
            </div>

            <div className="mb-4">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                id="message"
                className="form-control"
                rows="4"
                placeholder="Tell us about yourself"
                value={formData.message}
                onChange={handleInputChange}
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="btn btn-primary px-4"
                disabled={formStatus === "submitting"}
              >
                {formStatus === "submitting"
                  ? "Submitting..."
                  : "Submit Application"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

export default Careers;
