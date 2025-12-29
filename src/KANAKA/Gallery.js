import React, { useEffect } from "react";
import "./Style.css";
import GalleryImg from "./GalleryImg";
import { NavLink } from "react-router-dom";

const Gallery = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
     
      <section className="gallery-banner">
        <div className="container text-center">
          <h1 className="gallery-title">Our Collection Gallery</h1>

          <div className="gallery-breadcrumb">
            <NavLink to="/" className="breadcrumb-link">Home</NavLink>
            <span className="separator"> / </span>
            <span className="current-page">Gallery</span>
          </div>
        </div>
      </section>

  
      <section className="container gallery-wrapper py-5">
        <p className="gallery-intro">
          Discover the timeless beauty of KanakA Jewels through our curated
          gallery. Each photograph highlights the craftsmanship, elegance, and
          luxury of our signature jewellery pieces — designed to celebrate your
          moments of grace and beauty.
        </p>

  
        <GalleryImg />
      </section>
    </>
  );
};

export default Gallery;
