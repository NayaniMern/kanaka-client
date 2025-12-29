import React from "react";
import "./Style.css";

const images = [
  "https://www.manyavar.com/on/demandware.static/-/Library-Sites-ManyavarSharedLibrary/default/dwe457689d/5-Tips-for-Selecting-the-Perfect-Jewellery-for-Your-Faceshape_D.jpg",
  "https://jdschoolofdesign.b-cdn.net/wp-content/uploads/2024/06/The-Timeless-Allure-of-Gold-Jewellery-Design-Trends-techniques-and-tradition-1.jpg",
  "https://images.naptol.com/usr/local/csp/staticContent/product_images/horizontal/750x750/Sumangali-Jewellery-Collection-o1.jpg",
  "https://www.littlefingersindia.com/wp-content/uploads/2022/07/LFbridalset299.jpg",
  "https://www.suryavanshi.net/categoryimage/20230620182042Gold%20Jewellery%20Banner.jpg",
  "https://www.sneharateria.com/cdn/shop/articles/theweddingcorp_1200x1200.png?v=1676527615",
  "https://www.jdinstitute.edu.in/wp-content/uploads/2022/01/Traditional-Indian-Jewellery-History-And-Significance-3.jpg",
  "https://images.unsplash.com/flagged/photo-1570055349452-29232699cc63?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aW5kaWFuJTIwamV3ZWxyeXxlbnwwfHwwfHx8MA%3D%3D",
  "https://t4.ftcdn.net/jpg/02/92/45/45/360_F_292454520_pZBsOK30w2erTPcAtXbNtFLJk0kAZ3vE.jpg",
  "https://yellowchimes.com/cdn/shop/files/71x0kZjWcqL.jpg?v=1742985385&width=533",
  "https://www.tarinika.in/cdn/shop/files/c57c728d-664b-4015-8585-c9596e674579.jpg?v=1697026268&width=1200",
  "https://arshis.in/cdn/shop/collections/Picsart_23-05-28_01-46-40-852_1.jpg?v=1721893956&width=1500",
  "https://www.littlefingersindia.com/wp-content/uploads/2021/07/LFbridalset04.jpg",
    "https://www.chandbegum.com/images/portfolio-item104.jpg",
"https://d25xd2afqp2r8a.cloudfront.net/blog/78c85f11-5aa0-4876-a85a-2f1bffc3e989.jpg"

];

const GalleryImg = () => {
  return (
    <div className="gallery-grid">
      {images.map((src, index) => (
        <div className="gallery-item" key={index}>
          <img src={src} alt="jewellery" />
        </div>
      ))}
    </div>
  );
};

export default GalleryImg;
