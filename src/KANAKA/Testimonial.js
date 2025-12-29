import React from "react";
import "./Home.css";

const Testimonial = () => {
  const reviews = [
    {
      name: "Aarohi Sharma",
      role: "Verified Customer",
      review:
        "The jewellery quality is absolutely stunning! The craftsmanship, shine, and detailing exceeded my expectations. I loved the packaging too – felt so premium.",
      icon: "bi-emoji-smile-fill",
    },
    {
      name: "Meera Patel",
      role: "Regular Buyer",
      review:
        "I purchased a necklace for my anniversary. It looked even more beautiful in real life. Customer service was polite and delivery was very fast!",
      icon: "bi-heart-fill",
    },
    {
      name: "Ishitha Rao",
      role: "Happy Client",
      review:
        "Very elegant and classy designs. Lightweight, pure, and perfect for daily as well as festive wear. Highly recommended for gift purchases!",
      icon: "bi-stars",
    },
  ];

  return (
    <div className="testimonial-section container">
      <h2 className="testi-title">What Our Customers Say</h2>
      <p className="testi-subtitle">
        Real experiences from people who love our jewellery.
      </p>

      <div className="row mt-4 "data-aos="fade-right">
        {reviews.map((item, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="testi-card">
              <i className={`bi ${item.icon} testi-icon`}></i>
              <p className="review-text">"{item.review}"</p>

              <div className="reviewer-details">
                <h5 className="reviewer-name">{item.name}</h5>
                <span className="reviewer-role">{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
