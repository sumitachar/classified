import React from "react";

const PlotsLands = () => {
  return (
    <div className="d-md-block d-none">
        <div className="border-top mx-3 my-2"></div>
      <div className="search-box">
        <div className="d-flex align-items-center gap-2  px-4 py-2">
          <span className="d-flex align-items-center">
            {/* <span className="new-badge">NEW</span> */}
            <span className="ms-2">Looking for Plots/land ? Contact Us</span>
          </span>
          <a
            href="/contacts"
            className="text-primary text-decoration-none"
          >
            Click here
          </a>
        </div>
      </div>
    </div>
  );
};

export default PlotsLands;
