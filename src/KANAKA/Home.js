import React, {useEffect} from 'react'
import HomeCarousel from './HomeCarousel'
import Category from './Category'
import about from "./assets/about.jpg"
import discount from "./assets/discount.jpg"
import { NavLink } from 'react-router-dom'
import Testimonial from './Testimonial'



const Home = () => {
 
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <>
     <HomeCarousel/>
    <Category/>
    <section className="about-container container py-5">
        <h2 className="section-title text-center">About Us</h2>
        <div className="row align-items-center mt-4">
           <div className="col-md-6 "  >
            <img
              src={about}
              alt="About Jewellery"
              className="img-fluid about-img w-100 h-100"
            />
          </div>
          <div className="col-md-6">
            <p className="about-text fw-bold">
              We offer jewellery that blends elegance and modern design.  
              Our collection includes pieces that reflect beauty, purity,  
              and timeless craftsmanship. Each product is thoughtfully  
              designed to make your special moments even more precious.
            </p>
            <p className="about-text fw-bold">
              Whether you're celebrating a milestone or simply elevating  
              your everyday style, our jewellery is created to match your  
              personality and shine with you.
            </p>
            <NavLink to="/about">
            <button style={{
            background: "#3B0008",
            color: "#D4AF37",
            border: "2px solid #D4AF37",
            padding: "10px 20px",
            borderRadius: "8px",
            fontWeight: "700",
            textTransform: "uppercase",
            letterSpacing: "1px",
          }}>Learn More</button></NavLink>
          </div>

         
        </div>
      </section>
      <section>
        <div className="discount-container container mt-0 mb-3">
      <div className="row align-items-center">

        
        <div className="col-md-6 discount-text">
          <h5 className="small-title">ENJOY OUR</h5>

          <h1 className="main-title">Discounts!</h1>

          <p className="subtitle">
            We’re thrilled to have you as a part of our community. 
            Start exploring our collections.
          </p>

          <button className="btn discount-btn">
            <i className="bi bi-gift-fill me-2"></i>
            Welcome15
          </button>
        </div>

       
        <div className="col-md-6 text-center">
          <div className="img-wrapper">
            <img src={discount} alt="Offer" className="offer-img" />
          </div>
        </div>

      </div>
    </div></section>
    <Testimonial/>
   
    </>
   
  )
}

export default Home