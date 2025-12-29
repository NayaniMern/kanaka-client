import React from 'react'
import "./Home.css"

const Category = () => {
  return (
     <section className="categories container">
        <h2 className="section-title">Explore By Category</h2>
        <p className="section-subtitle fs-5" style={{color:"black"}} >Luxury jewellery crafted for every occasion</p>

        <div className="row mt-4">
          {[
            { title: "Necklaces", img: "https://cdn.joyalukkas.in/media/catalog/product/c/n/cn1400078797_1.jpg?tr=w-360" },
            { title: "Rings", img: "https://kinclimg8.bluestone.com/f_jpg,c_scale,w_1024,q_80,b_rgb:f0f0f0/giproduct/BIAR0097R08-POSTER-2126.jpg" },
            { title: "Earrings", img: "https://akshayagold.in/wp-content/uploads/2023/01/AG8.png" },
            { title: "Bangles", img: "https://img.tatacliq.com/images/i20//437Wx649H/MP000000023824771_437Wx649H_202409242250481.jpeg" }
          ].map((cat, index) => (
            <div className="col-md-3 col-6 mb-4" key={index}>
              <div className="category-card">
                <img src={cat.img} alt="error" />
                <h4 className='fs-4 text-center mt-2 fw-bold' style={{color:"black"}}>{cat.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>
  )
}

export default Category