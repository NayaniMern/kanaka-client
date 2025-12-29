import React, { useEffect } from "react";
import "./Style.css";
import { NavLink } from "react-router-dom";
import about from "./assets/about.webp"
import craft from "./assets/craft.jpg"

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
      <section className="gallery-banner ">
        <div className="container text-center">
          <div className="gallery-title">
            <h1>About KANAKA</h1>
            <p>Where Tradition Meets Timeless Elegance</p>
          </div>
          <div className="gallery-breadcrumb">
            <NavLink to="/" className="breadcrumb-link">
              Home
            </NavLink>
            <span className="separator"> / </span>
            <span className="current-page">About</span>
          </div>
        </div>
      </section>

      
      <section className="about-section container overflow-hidden">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <img src={about} className="w-100 h-100" alt="error"/>
          </div>

          <div className="col-lg-6">
            <h2 className="about-title">Our Story</h2>
            <p className="about-text">
              At <strong>KANAKA</strong>, jewellery is more than adornment—it is
              emotion, heritage, and celebration. Each design is inspired by
              Indian artistry and created with unmatched craftsmanship to bring
              timeless beauty to life.
            </p>
            <p className="about-text">
              Our skilled artisans craft each piece with precision and passion,
              blending traditional techniques with modern sophistication to
              deliver jewellery that reflects elegance and purity.
            </p>
          </div>
        </div>
      </section>

    
      <section className="container about-features">
        <h2 className="text-center mb-4 text-uppercase">Why Choose KANAKA?</h2>

        <div className="container">
          <div className="row text-center">
            <div className="col-md-4 feature-box">
              <i className="bi bi-shield-check feature-icon"></i>
              <h4>BIS Hallmarked Gold</h4>
              <p>Guaranteed purity with every purchase.</p>
            </div>

            <div className="col-md-4 feature-box">
              <i className="bi bi-gem feature-icon"></i>
              <h4>Handcrafted Designs</h4>
              <p>Each jewellery piece is crafted with artistic excellence.</p>
            </div>

            <div className="col-md-4 feature-box">
              <i className="bi bi-truck feature-icon"></i>
              <h4>Free & Secure Delivery</h4>
              <p>Fast, safe and insured delivery across India.</p>
            </div>
          </div>
        </div>
      </section>

     
      <section className="about-section container p-5">
        <div className="row align-items-center">
          

          <div className="col-lg-6 ">
            <h2 className="about-title">Craftsmanship</h2>
            <p className="about-text">
              Our jewellery goes through detailed crafting stages: designing,
              handwork, stone setting, polishing, and finishing. Every piece is
              a masterpiece shaped with precision and love.
            </p>
            <p className="about-text">
              We combine age-old techniques with modern quality checks to ensure
              unmatched brilliance in every creation.
            </p>
          </div>
           <div className="col-lg-6 ">
            <img src={craft} alt="error" className="w-100 h-75"/>
          
          </div>
        </div>
       
      </section>

  
<section className=" container process-section">
  <div className="container">
    <h2 className="text-center mb-4 text-uppercase">Jewellery Making Process</h2>

    <div className="row text-center">

      <div className="col-md-3 process-step">
        <i className="bi bi-pencil-square process-icon"></i>
        <h2>Design</h2>
        <p>Unique sketches crafted by expert designers.</p>
      </div>

      <div className="col-md-3 process-step">
        <i className="bi bi-tools process-icon"></i>
        <h2>Handwork</h2>
        <p>Traditional artisans shape every detail by hand.</p>
      </div>

      <div className="col-md-3 process-step">
        <i className="bi bi-brilliance process-icon"></i>
        <h2>Stone Setting</h2>
        <p>Each stone is placed with precision & perfection.</p>
      </div>

      <div className="col-md-3 process-step">
        <i className="bi bi-check-circle-fill process-icon"></i>
        <h2>Finishing</h2>
        <p>Polished to perfection for a flawless shine.</p>
      </div>

    </div>
  </div>
</section>

<section className="mission-vision container">
  <div className="container">

    <h2 className="text-center mv-title">Our Mission & Our Vision</h2>

    <div className="row">

      <div className="col-lg-6">
        <div className="mv-box">
          <i className="bi bi-bullseye mv-icon"></i>
          <h3>Our Mission</h3>
          <p>
            At <strong>KANAKA</strong>, our mission is to preserve the heritage of Indian jewellery 
            while crafting pieces that resonate with modern elegance.  
            We are dedicated to offering BIS-hallmarked purity, timeless handcrafted designs, 
            and an experience built on trust, luxury, and authenticity.
          </p>
        </div>
      </div>

    
      <div className="col-lg-6">
        <div className="mv-box">
          <i className="bi bi-eye mv-icon"></i>
          <h3>Our Vision</h3>
          <p>
            Our vision is to become India’s most trusted jewellery brand, 
            known for purity, craftsmanship, and customer-first values.  
            We aim to blend tradition with innovation and create jewellery 
            that celebrates moments, emotions, and generations.
          </p>
        </div>
      </div>

    </div>
  </div>
</section>


    </>
  );
};

export default About;
