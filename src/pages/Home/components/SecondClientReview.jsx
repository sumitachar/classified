import React from "react";

const SecondClientReview = () => {
  return (
    <section className="exprience_trust_main body_margin body_padding">
      <div className="container">
        <div className="heading">
          <div className="heading_style" data-border-content="Exclusive" >
            <span className="span_text">
              <span>Why Classified</span>
            </span>
            <h2 className="text-uppercase">Experience & Trust</h2>
          </div>
          <p className="max_w_p">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis
            blanditiis ea dolore mollitia, facere, dignissimos, ab et nemo
            incidunt rem ratione officia magni officiis illum hic velit enim
            illo aliquid?
          </p>
        </div>

        <div className="row g-4 main_row">
          {[
            {
              icon: "https://cdn.lordicon.com/nocovwne.json",
              title: "Personalized Search & Selection",
              description:
                "Our experienced property advisors deeply understand your unique needs, delivering top choices tailored to your requirements.",
            },
            {
              icon: "https://cdn.lordicon.com/ndydpcaq.json",
              title: "Loan Assistance & Legal Advice",
              description:
                "Our advisors are by your side through every legal step, ensuring a hassle-free and secure property purchase.",
            },
            {
              icon: "https://cdn.lordicon.com/zniqnylq.json",
              title: "Expert-Guided Site Visits",
              description:
                "Gain first-hand insights and explore every detail with our team during physical site inspections.",
            },
            {
              icon: "https://cdn.lordicon.com/qduilmpq.json",
              title: "Support from Purchase to Possession",
              description:
                "We support you through the entire buying process and ensure a smooth transition to possession.",
            },
          ].map((item, index) => (
            <div key={index} className="col-md-6">
              <div className="info-card p-4 rounded-4 shadow-sm d-flex align-items-start">
                <lord-icon
                  src={item.icon}
                  trigger="loop"
                  colors="primary:#121331,secondary:#3a47d5"
                  style={{ width: "60px", height: "60px" }}
                ></lord-icon>
                <div className="ms-3">
                  <h4 className="fw-semibold">{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecondClientReview;
