import React, { useEffect } from "react";
import "./Style.css";
import { NavLink } from "react-router-dom";
import SendEnquiry from "./SendEnquiry";


const Contact = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      

      <section className="gallery-banner">
              <div className="container text-center">
                <div className="gallery-title">
                  <h1>Contact Us</h1>
                  <p>We would love to assist you. Reach out anytime!</p>
                </div>
                <div className="gallery-breadcrumb">
                  <NavLink to="/" className="breadcrumb-link">
                    Home
                  </NavLink>
                  <span className="separator"> / </span>
                  <span className="current-page">Contact</span>
                </div>
              </div>
            </section>

     
      <section className="contact-section container p-5">
        <div className="row">

       
          <div className="col-lg-6 contact-info">

            <h2 className="contact-title">Get in Touch</h2>
            <p className="contact-text">
              Have questions? Want to know more about our jewellery?  
              Feel free to contact us — our team is always here to assist you.
            </p>

            <div className="info-box">
              <i className="bi bi-telephone-fill"></i>
              <div>
                <h5>Phone</h5>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="info-box">
              <i className="bi bi-envelope-fill"></i>
              <div>
                <h5>Email</h5>
                <p>support@kanakajewels.com</p>
              </div>
            </div>

            <div className="info-box">
              <i className="bi bi-geo-alt-fill"></i>
              <div>
                <h5>Address</h5>
                <p>Hyderabad, Telangana, India</p>
              </div>
            </div>

            <div className="info-box">
              <i className="bi bi-clock-fill"></i>
              <div>
                <h5>Working Hours</h5>
                <p>Mon - Sat: 10:00 AM to 7:00 PM</p>
              </div>
            </div>

          </div>

         
          <div className="col-lg-6">
           <SendEnquiry/>
          </div>

        </div>
      </section>
    

     <section className="map-section container mb-3">
  <iframe
    title="Kanaka Location"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.559617124!2d78.486671!3d17.385044!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb98d5f87b9e5f%3A0x4e4c88bd3c3c5dbd!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1709999999999"
    allowFullScreen=""
    loading="lazy"
  ></iframe>
</section>

    </>
  );
};

export default Contact;
